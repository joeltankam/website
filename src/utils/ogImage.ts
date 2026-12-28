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

function drawConstellation(ctx: CanvasRenderingContext2D) {
  const fade = ctx.createLinearGradient(842, 0, 1148, 0)
  fade.addColorStop(0, 'rgba(96, 165, 250, .06)')
  fade.addColorStop(1, 'rgba(96, 165, 250, .56)')

  ctx.save()
  ctx.strokeStyle = fade
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.globalAlpha = .72
  ctx.lineWidth = 1.5
  ctx.stroke(new Path2D('M954 174L1067 158 1143 212 1088 293 1148 347 1134 430 1057 476 972 441 892 396 M954 174L897 238 963 310 892 396 M954 174L1021 243 1067 158 M897 238L1021 243 1088 293 1035 368 1148 347 M1021 243L963 310 1035 368 972 441 M1035 368L1134 430'))
  ctx.globalAlpha = 1
  ctx.lineWidth = 8
  ctx.stroke(new Path2D('M954 174h.01 M1067 158h.01 M1143 212h.01 M1021 243h.01 M897 238h.01 M963 310h.01 M1088 293h.01 M1148 347h.01 M1035 368h.01 M892 396h.01 M972 441h.01 M1134 430h.01 M1057 476h.01'))
  ctx.lineWidth = 4
  ctx.stroke(new Path2D('M878 187h.01 M1104 236h.01 M1006 304h.01 M1060 419h.01 M1114 484h.01'))
  ctx.restore()
}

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
  ctx.strokeStyle = border
  ctx.stroke(frame)
  drawConstellation(ctx)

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
