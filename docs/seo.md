# Discoverability

## Page metadata

[useSeo.ts](../src/composables/useSeo.ts) updates titles, descriptions, canonical URLs, Open Graph tags, and X/Twitter cards in the browser for views that use it. [BlogPost.vue](../src/views/BlogPost.vue) also supplies article metadata and structured data. The initial HTML uses defaults in [index.html](../index.html). Inspect both the original HTML and the rendered document when debugging; not every crawler runs client-side JavaScript.

## Sitemap and feeds

| Output | Build plugin | Contents |
| --- | --- | --- |
| `dist/sitemap.xml` | [Sitemap plugin](../plugins/vite-plugin-sitemap.ts) | Home, About, Blog, and article URLs |
| `dist/rss.xml` | [RSS/Atom plugin](../plugins/vite-plugin-rss.ts) | RSS 2.0 entries with title, URL, excerpt, date, and tags |
| `dist/atom.xml` | [RSS/Atom plugin](../plugins/vite-plugin-rss.ts) | Atom 1.0 entries derived from the same posts |

The Blog page links to `/rss.xml`. The sitemap is advertised in [robots.txt](../public/robots.txt). After publishing an article, confirm its stable URL appears in all three files and check the feed in a reader. Keep [article frontmatter](content.md#articles) current because the generators use it directly.

## Share images

[ogImage.ts](../src/utils/ogImage.ts) selects static SVG defaults and can render an article image to a 1200 × 630 canvas using its title, excerpt, tags, and author. `/og-preview` in the dev server exercises the generator. Article data URLs are browser-generated and might not be accepted by social crawlers; test the deployed share URL before promising a rich preview.
