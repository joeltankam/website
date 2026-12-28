# Content and integrations

## Articles

Add Markdown files in `src/posts`. The filename becomes the slug in `/post/:slug`; keep it stable to avoid breaking links. Supply the `title`, `date`, `excerpt`, `author`, and `tags` frontmatter used by the [post loader](../src/utils/blog.ts). Quote dates in `YYYY-MM-DD` form.

Do not commit local preview fixtures or unpublished drafts. Review the article in development, then build and check its URL in the [feeds and sitemap](seo.md).

## Projects

Project case studies are prepared but not published yet: there is no route, navigation entry, or sitemap entry. To draft one, add `src/projects/<slug>.md` with a lowercase kebab-case filename and this frontmatter, validated by the [project loader](../src/utils/projects.ts):

```yaml
title: Example site
summary: One sentence describing the outcome.
role: Design and development
period: "2021–2024"
tags: [vue, accessibility]
links:
  - { label: Live site, url: "https://example.com" }
screenshots:
  - { src: /assets/projects/example/home.png, alt: Home page with the search panel open, caption: Optional }
published: false
```

Invalid frontmatter fails the build. Links must use HTTPS, and every screenshot needs descriptive alt text. Only `published: true` projects are returned by `getPublishedProjects()`. Publishing the first project also requires a page, navigation entry, sitemap entry, and approval.

## Newsletter

[Newsletter.vue](../src/components/Newsletter.vue) sends the subscriber's email address to Buttondown's embedded subscription endpoint. The username is configured in [site.config.ts](../site.config.ts), and no API key is used by the form. If Buttondown is configured for RSS-to-email, use the production `/rss.xml` URL. Verify form rendering without submitting real subscriptions during routine local work.

## Comments

[Comments.vue](../src/components/Comments.vue) loads Giscus on article pages. It uses the configured GitHub owner and the component's repository and discussion category IDs. If the repository or category changes, enable GitHub Discussions and use [Giscus setup](https://giscus.app/) to regenerate the IDs. The component uses Giscus's built-in theme value; there is no local custom stylesheet.

Review the [privacy page](../src/views/Privacy.vue) if either service changes what the site collects or shares.
