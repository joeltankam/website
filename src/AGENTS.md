# Site source guidance

- Reuse existing Vue components, composables, and styles. Keep Tailwind class names statically detectable, and keep appearance changes out of unrelated work.
- Preserve existing routes and article slugs. After routing, metadata, or Markdown rendering changes, check affected routes in the browser and inspect the relevant built HTML, sitemap, or feeds using the [discoverability guide](../docs/seo.md).
- Follow the [content guide](../docs/content.md) for frontmatter and integration checks. Do not submit real Buttondown subscriptions or Giscus comments while testing.
