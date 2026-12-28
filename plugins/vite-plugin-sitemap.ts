import type { Plugin } from 'vite'
import { readPostFrontmatter } from './post-frontmatter.ts'

interface SitemapOptions {
  hostname: string
}

interface SitemapPage {
  path: string
  lastmod?: string
  priority: string
  changefreq: string
}

function getPostsFromFileSystem() {
  try {
    return readPostFrontmatter().sort((a, b) =>
      new Date(b.data.date).getTime() - new Date(a.data.date).getTime()
    )
  } catch (error) {
    console.error('Error reading posts:', error)
    return []
  }
}

export function sitemapPlugin(options: SitemapOptions): Plugin {
  return {
    name: 'vite-plugin-sitemap',
    apply: 'build',
    async closeBundle() {
      const { hostname } = options
      const posts = getPostsFromFileSystem()
      
      const staticPages: SitemapPage[] = [
        { path: '/', priority: '1.0', changefreq: 'monthly' },
        { path: '/about', priority: '0.9', changefreq: 'monthly' },
        { path: '/blog', priority: '0.9', changefreq: 'weekly' }
      ]
      
      const postPages: SitemapPage[] = posts.map(post => ({
        path: `/post/${post.slug}`,
        lastmod: new Date(post.data.date).toISOString().slice(0, 10),
        priority: '0.8',
        changefreq: 'monthly'
      }))
      
      const allPages = [...staticPages, ...postPages]
      
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPages.map(page => `  <url>
    <loc>${hostname}${page.path}</loc>${page.lastmod ? `\n    <lastmod>${page.lastmod}</lastmod>` : ''}
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`).join('\n')}
</urlset>
`
      
      // Write sitemap to dist folder
      const fs = await import('fs')
      const path = await import('path')
      const distPath = path.resolve(process.cwd(), 'dist', 'sitemap.xml')
      
      fs.writeFileSync(distPath, sitemap, 'utf-8')
      console.log(`✓ Generated sitemap.xml with ${allPages.length} URLs`)
    }
  }
}
