# Discoverability

## Page metadata

The [SEO build plugin](../plugins/vite-plugin-seo.ts) writes route-specific HTML for Home, About, Blog, Privacy, and each article. Titles, descriptions, canonical URLs, and social tags are available before JavaScript runs. Cloudflare Pages serves files such as `about.html` at `/about`, so public URLs are unchanged.

[seo.ts](../src/utils/seo.ts) defines the metadata for both the build and [client-side navigation](../src/composables/useSeo.ts). Canonical and share URLs use the configured production hostname. [BlogPost.vue](../src/views/BlogPost.vue) also adds article structured data in the browser.

## Sitemap and feeds

| Output | Build plugin | Contents |
| --- | --- | --- |
| `dist/sitemap.xml` | [Sitemap plugin](../plugins/vite-plugin-sitemap.ts) | Home, About, Blog, and article URLs |
| `dist/rss.xml` | [RSS/Atom plugin](../plugins/vite-plugin-rss.ts) | RSS 2.0 entries with title, URL, excerpt, date, and tags |
| `dist/atom.xml` | [RSS/Atom plugin](../plugins/vite-plugin-rss.ts) | Atom 1.0 entries derived from the same posts |

The Blog page links to `/rss.xml`. The sitemap is advertised in [robots.txt](../public/robots.txt). After publishing an article, confirm its stable URL appears in all three files and check the feed in a reader. Keep [article frontmatter](content.md#articles) current because the generators use it directly.

## Share images

The [Home](../public/og-default.svg), [Blog](../public/og-blog.svg), and [About](../public/og-about.svg) SVGs are the source for 1200 × 630 PNGs generated during the build. Open Graph and X tags point to the PNGs over HTTPS. Articles have their own share title and description and use the Blog PNG, which crawlers can fetch without JavaScript.

The cards echo the [homepage's animated particles](../src/views/Home.vue) with a still constellation that fades toward the text. Keep the motif inline in the SVGs and the canvas renderer so the cards render without loading the homepage script or a separate image.

Open `/og-preview` on the dev server to compare the page cards or try article copy in the [canvas generator](../src/utils/ogImage.ts). Those custom article images are preview-only. To verify a production share, inspect the raw HTML and fetch its `og:image` URL rather than checking only the rendered document.
