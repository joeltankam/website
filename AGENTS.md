# Repository guidance

This is a personal Vue 3, TypeScript, Vite, and Tailwind CSS site deployed to Cloudflare Pages.

## Setup and checks

- Use the Node version in [.node-version](.node-version) and install with `npm ci`. Keep `package-lock.json` in sync with dependency changes.
- For site changes, run `npm run type-check` and `npm run build`; preview with `npm run dev`. For Markdown changes, run `npm run check:markdown`.
- Start with the [maintenance guides](docs/README.md). Before editing under `src/`, read [src/AGENTS.md](src/AGENTS.md), including when starting the session at the repository root.

## Content and production

- Do not create or publish personal content without explicit approval. Keep local fixtures and unpublished drafts out of Git.
- Preserve public URLs, feed formats, and integration behavior unless a change is approved.
- Use a working branch for changes that are not approved for production. Every push to `master` runs verification; changes to [deployment inputs](docs/cloudflare-pages.md) can publish automatically.
