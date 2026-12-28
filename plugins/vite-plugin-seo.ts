import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { Resvg } from '@resvg/resvg-js'
import type { Plugin } from 'vite'
import { readPostFrontmatter } from './post-frontmatter.ts'
import { getPostSeo, getSeoHeadTags, pageSeo, shareCards, type SeoMetadata } from '../src/utils/seo.ts'

const start = '<!-- page-seo:start -->'
const end = '<!-- page-seo:end -->'
const block = /<!-- page-seo:start -->[\s\S]*?<!-- page-seo:end -->/

function escapeHtml(text: string): string {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;').replaceAll('"', '&quot;')
}

function renderSeo(html: string, seo: SeoMetadata): string {
  if (!block.test(html)) throw new Error('Missing page SEO markers in index.html')

  const tags = getSeoHeadTags(seo).map(({ tag, attributes }) => {
    const attrs = Object.entries(attributes).map(([name, value]) => `${name}="${escapeHtml(value)}"`).join(' ')
    return `<${tag} data-page-seo ${attrs}>`
  })
  return html.replace(block, () => [
    start,
    `<title>${escapeHtml(seo.title)}</title>`,
    ...tags,
    end
  ].join('\n    '))
}

function readArticleSeo(): SeoMetadata[] {
  return readPostFrontmatter().map(({ slug, data }) => {
    const { title, excerpt, date, tags } = data
    if (
      typeof title !== 'string' || !title.trim() ||
      typeof excerpt !== 'string' || !excerpt.trim() ||
      !(typeof date === 'string' || date instanceof Date) || !Number.isFinite(new Date(date).getTime()) ||
      !Array.isArray(tags) || !tags.every(tag => typeof tag === 'string')
    ) {
      throw new Error(`Invalid SEO frontmatter in src/posts/${slug}.md: expected a title, excerpt, date, and string tags`)
    }
    return getPostSeo(slug, { title, excerpt, date, tags })
  })
}

export function seoPlugin(): Plugin {
  return {
    name: 'vite-plugin-seo',
    transformIndexHtml(html) {
      return renderSeo(html, pageSeo.home)
    },
    async writeBundle({ dir }) {
      if (!dir) throw new Error('The SEO plugin requires a build output directory')

      const html = await readFile(join(dir, 'index.html'), 'utf-8')
      const routes = [pageSeo.about, pageSeo.blog, pageSeo.privacy, ...readArticleSeo()]
      for (const seo of routes) {
        // Pages serves route.html at /route; route/index.html would add a trailing slash.
        const file = join(dir, `${decodeURIComponent(seo.path.slice(1))}.html`)
        await mkdir(dirname(file), { recursive: true })
        await writeFile(file, renderSeo(html, seo))
      }

      for (const { filename } of Object.values(shareCards)) {
        const svg = await readFile(join(dir, `${filename}.svg`))
        const rasterizer = new Resvg(svg, { font: { defaultFontFamily: 'Arial' } })
        await writeFile(join(dir, `${filename}.png`), rasterizer.render().asPng())
      }
    }
  }
}
