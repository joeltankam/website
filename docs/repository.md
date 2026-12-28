# Repository map

## Where to start

| Change | Entry point | What to preserve |
| --- | --- | --- |
| Pages and routing | [Vue router](../src/router/index.ts), [page views](../src/views) | Public paths and article slugs; `/og-preview` is development-only. |
| Articles, projects, and integrations | [Content guide](content.md), [site settings](../site.config.ts) | Articles under `src/posts` use filenames as slugs. An empty checkout can build without articles. Project case studies have a loader but no public route. |
| Build and discoverability | [Vite config](../vite.config.js), [build plugins](../plugins), [discoverability guide](seo.md) | Vite wires the SEO, sitemap, and feed plugins. The plugins share a [frontmatter reader](../plugins/post-frontmatter.ts); the [browser article loader](../src/utils/blog.ts) reads the same Markdown separately. Check both paths when changing the content format. |
| Verification and deployment | [Cloudflare Pages guide](cloudflare-pages.md) | Verification runs on every `master` push; automatic production deployment is gated by the build-input diff. |

## Decisions in Git history

Use `git show <commit>` to inspect the original change and the linked guides for current behavior.

| Commit | Why it matters |
| --- | --- |
| `9f1e695` | Added the case-study loader without publishing projects. A public launch requires an explicit content and routing decision. |
| `084f114` | Scoped Tailwind scanning and production deployment inputs so documentation and agent instructions do not affect the published site. |
| `b3a40a6` | Split verification from deployment. Cloudflare receives the artifact from the verified build rather than rebuilding it. |
| `1865312` | Added route-specific HTML and PNG share images at build time so crawlers need not execute Vue. Keep build-time and client-side metadata aligned. |

## Agent instructions

- [OpenAI Codex](https://developers.openai.com/codex/guides/agents-md/) reads [AGENTS.md](../AGENTS.md) from the repository root toward the working directory. Root-started sessions should read [src/AGENTS.md](../src/AGENTS.md) before editing source.
- [Claude Code](https://code.claude.com/docs/en/memory) imports the shared instructions via [CLAUDE.md](../CLAUDE.md) and the [path-scoped source rule](../.claude/rules/site.md).
- [GitHub Copilot](https://docs.github.com/copilot/how-tos/copilot-on-github/customize-copilot/add-custom-instructions/add-repository-instructions) uses [repository instructions](../.github/copilot-instructions.md) and [path-specific instructions](../.github/instructions/site.instructions.md) that point to the same shared files.

Keep durable rules in the shared files, operational details in the maintenance guides, and vendor files limited to loading or pointing to the relevant guidance. Do not commit local agent settings, memory, or transcripts.
