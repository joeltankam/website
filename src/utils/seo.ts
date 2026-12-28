import { siteConfig } from '../../site.config.ts'

export const shareCards = {
  home: { filename: 'og-default', alt: `${siteConfig.author}, Software Engineer` },
  about: { filename: 'og-about', alt: `About ${siteConfig.author}, Software Engineer` },
  blog: { filename: 'og-blog', alt: `Software Engineering & Technology, a blog by ${siteConfig.author}` }
}

export const pageSeo = {
  home: {
    path: '/',
    title: `${siteConfig.author} - Software Engineer`,
    description: 'Software engineer based in Paris, France, writing about software engineering and technology.',
    card: shareCards.home
  },
  about: {
    path: '/about',
    title: `About | ${siteConfig.author}`,
    description: 'Learn about my work in distributed systems, cloud architecture, and developer tools, including .NET and real-time data processing.',
    card: shareCards.about
  },
  blog: {
    path: '/blog',
    title: `Blog | ${siteConfig.author}`,
    description: siteConfig.description,
    card: shareCards.blog
  },
  privacy: {
    path: '/privacy',
    title: `Privacy Policy | ${siteConfig.author}`,
    description: 'How this site handles personal data, including newsletter subscriptions and blog comments.',
    card: shareCards.home
  }
}

type PageSeo = (typeof pageSeo)[keyof typeof pageSeo]

export interface SeoMetadata {
  path: string
  title: string
  description: string
  card: PageSeo['card']
  article?: { publishedTime: string; tags: string[] }
  prevUrl?: string
  nextUrl?: string
}

export function siteUrl(path: string): string {
  return new URL(path, siteConfig.hostname).href
}

export function getPostSeo(slug: string, post: {
  title: string
  excerpt: string
  date: string | Date
  tags: string[]
}): SeoMetadata {
  return {
    path: `/post/${encodeURIComponent(slug)}`,
    title: `${post.title} | ${siteConfig.author}`,
    description: post.excerpt,
    card: shareCards.blog,
    article: { publishedTime: new Date(post.date).toISOString(), tags: post.tags }
  }
}

export function getSeoHeadTags(seo: SeoMetadata) {
  const meta = (name: string, content: string) => ({
    tag: 'meta', attributes: { name, content }
  })
  const og = (property: string, content: string) => ({
    tag: 'meta', attributes: { property, content }
  })
  const link = (rel: string, href: string) => ({
    tag: 'link', attributes: { rel, href }
  })
  const url = siteUrl(seo.path)
  const image = siteUrl(`/${seo.card.filename}.png`)
  return [
    link('canonical', url),
    meta('description', seo.description),
    meta('author', siteConfig.author),
    og('og:type', seo.article ? 'article' : 'website'),
    og('og:url', url),
    og('og:title', seo.title),
    og('og:description', seo.description),
    og('og:image', image),
    og('og:image:type', 'image/png'),
    og('og:image:width', '1200'),
    og('og:image:height', '630'),
    og('og:image:alt', seo.card.alt),
    meta('twitter:card', 'summary_large_image'),
    meta('twitter:title', seo.title),
    meta('twitter:description', seo.description),
    meta('twitter:image', image),
    meta('twitter:image:alt', seo.card.alt),
    ...(seo.article ? [
      og('article:published_time', seo.article.publishedTime),
      og('article:section', 'Technology'),
      ...seo.article.tags.map(tag => og('article:tag', tag))
    ] : []),
    ...(seo.prevUrl ? [link('prev', seo.prevUrl)] : []),
    ...(seo.nextUrl ? [link('next', seo.nextUrl)] : [])
  ]
}
