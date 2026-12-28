import { type BlogPost } from './blog'
import { siteConfig } from '../../site.config.ts'

export interface OGImageOptions {
  title: string
  description?: string
  author?: string
  date?: string
  tags?: string[]
}

const fontFamily = 'system-ui, sans-serif'

function fitText(ctx: CanvasRenderingContext2D, text: string, width: number, truncated = false): string {
  if (!truncated && ctx.measureText(text).width <= width) return text

  let visible = ''
  for (const character of text) {
    if (ctx.measureText(`${visible}${character}…`).width > width) break
    visible += character
  }
  return `${visible.trimEnd()}…`
}

function wrapText(ctx: CanvasRenderingContext2D, text: string, width: number, maxLines: number): string[] {
  if (!text.trim()) return []

  const lines: string[] = []
  let line = ''
  for (const word of text.trim().split(/\s+/)) {
    const next = line ? `${line} ${word}` : word
    if (line && ctx.measureText(next).width > width) {
      if (lines.length === maxLines - 1) return [...lines, fitText(ctx, line, width, true)]
      lines.push(fitText(ctx, line, width))
      line = word
    } else {
      line = next
    }
  }
  return [...lines, fitText(ctx, line, width)]
}

export function generateOGImage(options: OGImageOptions): string {
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')

  if (!ctx) {
    return `${window.location.origin}/og-default.svg`
  }

  const width = 1200
  const height = 630
  const left = 80
  const right = 1120
  const contentWidth = 960
  const accent = '#3348a3'
  const ink = '#17233b'
  const muted = '#475569'
  const border = '#dce2ef'

  canvas.width = width
  canvas.height = height

  ctx.fillStyle = '#f3f5fa'
  ctx.fillRect(0, 0, width, height)

  const frame = new Path2D()
  frame.roundRect(32, 32, 1136, 566, 22)
  ctx.fillStyle = '#fff'
  ctx.fill(frame)
  ctx.save()
  ctx.clip(frame)
  ctx.strokeStyle = '#e9edf8'
  ctx.lineWidth = 2
  for (const radius of [160, 225, 290]) {
    ctx.beginPath()
    ctx.arc(1195, 315, radius, 0, Math.PI * 2)
    ctx.stroke()
  }
  ctx.restore()
  ctx.strokeStyle = border
  ctx.stroke(frame)

  ctx.fillStyle = accent
  ctx.beginPath()
  ctx.roundRect(left, 76, 52, 52, 12)
  ctx.fill()
  ctx.font = `700 23px ${fontFamily}`
  ctx.textAlign = 'center'
  ctx.fillStyle = '#fff'
  ctx.fillText('JT', 106, 110)
  ctx.textAlign = 'left'
  ctx.font = `600 24px ${fontFamily}`
  ctx.fillStyle = muted
  ctx.fillText(new URL(siteConfig.hostname).hostname, 151, 110)
  ctx.textAlign = 'right'
  ctx.font = `700 20px ${fontFamily}`
  ctx.fillStyle = accent
  ctx.fillText('ARTICLE', right, 110)
  ctx.textAlign = 'left'

  const titleFont = `700 57px ${fontFamily}`
  const descriptionFont = `30px ${fontFamily}`
  const tagFont = `600 20px ${fontFamily}`
  ctx.font = titleFont
  const title = wrapText(ctx, options.title, contentWidth, 3)
  ctx.font = descriptionFont
  const description = wrapText(ctx, options.description ?? '', contentWidth, 2)
  const tags = options.tags?.map(tag => tag.trim()).filter(Boolean).slice(0, 5) ?? []

  const titleHeight = title.length * 64
  const descriptionHeight = description.length ? 12 + description.length * 36 : 0
  const tagsHeight = tags.length ? 16 + 36 : 0
  // Center the copy between the header and footer, reserving room for every visible section.
  let y = 172 + (332 - (titleHeight + descriptionHeight + tagsHeight)) / 2

  ctx.strokeStyle = accent
  ctx.lineWidth = 5
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(left, y - 16)
  ctx.lineTo(left + 56, y - 16)
  ctx.stroke()

  ctx.font = titleFont
  ctx.fillStyle = ink
  title.forEach((line, index) => ctx.fillText(line, left, y + 52 + index * 64))
  y += titleHeight

  ctx.font = descriptionFont
  ctx.fillStyle = muted
  description.forEach((line, index) => ctx.fillText(line, left, y + 40 + index * 36))
  y += descriptionHeight + 16

  ctx.font = tagFont
  let x = left
  for (const tag of tags) {
    const label = fitText(ctx, `#${tag}`, 268)
    const tagWidth = Math.ceil(ctx.measureText(label).width) + 32
    if (x + tagWidth > left + contentWidth) break

    ctx.fillStyle = '#eff2fb'
    ctx.beginPath()
    ctx.roundRect(x, y, tagWidth, 36, 18)
    ctx.fill()
    ctx.fillStyle = accent
    ctx.fillText(label, x + 16, y + 25)
    x += tagWidth + 12
  }

  ctx.fillStyle = border
  ctx.fillRect(left, 521, right - left, 1)
  ctx.fillStyle = muted
  ctx.font = `25px ${fontFamily}`
  const date = options.date ? new Date(options.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }) : ''
  if (options.author) {
    const authorWidth = right - left - (date ? ctx.measureText(date).width + 24 : 0)
    ctx.fillText(fitText(ctx, options.author, authorWidth), left, 565)
  }
  if (date) {
    ctx.textAlign = 'right'
    ctx.fillText(date, right, 565)
  }

  return canvas.toDataURL('image/png')
}

/**
 * Generate OG image for a blog post
 */
export function generateBlogPostOGImage(post: BlogPost): string {
  return generateOGImage({
    title: post.frontmatter.title,
    description: post.frontmatter.excerpt,
    author: siteConfig.author,
    date: post.frontmatter.date,
    tags: post.frontmatter.tags
  })
}

/**
 * Get the appropriate OG image for a page
 */
export function getOGImage(type: 'home' | 'blog' | 'about' | 'post', post?: BlogPost): string {
  const baseUrl = window.location.origin
  
  switch (type) {
    case 'home':
      return `${baseUrl}/og-default.svg`
    case 'blog':
      return `${baseUrl}/og-blog.svg`
    case 'about':
      return `${baseUrl}/og-about.svg`
    case 'post':
      // Generate dynamic OG image for blog posts
      return post ? generateBlogPostOGImage(post) : `${baseUrl}/og-default.svg`
    default:
      return `${baseUrl}/og-default.svg`
  }
}
