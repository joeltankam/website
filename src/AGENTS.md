# Site source guidance

- Reuse existing Vue components, composables, and styles. Keep Tailwind class names statically detectable.
- Preserve route paths and article slugs. Keep appearance changes out of unrelated work.
- For changes to routing, metadata, or Markdown rendering, check affected routes in the browser and verify the relevant sitemap and feed output from `npm run build`.
- Follow the [content guide](../docs/content.md) for post frontmatter and integration checks. Do not submit real subscriptions or comments while testing.
