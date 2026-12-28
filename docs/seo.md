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

The [Home](../public/og-default.svg), [Blog](../public/og-blog.svg), and [About](../public/og-about.svg) cards are static SVGs. [ogImage.ts](../src/utils/ogImage.ts) renders matching 1200 × 630 article cards from the title, excerpt, tags, author, and date. Long titles and excerpts end with an ellipsis, and tags stop when the row fills.

The cards echo the [homepage's animated particles](../src/views/Home.vue) with a still constellation that fades toward the text. Keep the motif inline in the SVGs and the canvas renderer so the cards render without loading the homepage script or a separate image.

Open `/og-preview` on the dev server to compare the page cards, review any local posts, or try long copy in the custom generator. Article data URLs are browser-generated and might not be accepted by social crawlers; test the deployed share URL before promising a rich preview.
