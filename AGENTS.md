# Repository guidance

## Setup and checks

- Use the Node version in `.node-version` and install with `npm ci`. Keep `package-lock.json` in sync with dependency changes.
- Run `npm run type-check` and `npm run build` for site changes; use `npm run dev` to preview.
- Run `npm run check:markdown` for Markdown changes.

## Site boundaries

- This is a personal Vue/Vite site. Do not create or publish personal content without explicit approval.
- Preserve public URLs, feed formats, and integration behavior unless a change is approved.
- Pushes to `master` that touch deployment inputs can publish to production. Keep unapproved visual changes and local content fixtures out of that branch.
- Start with the [maintenance guides](docs/README.md). For site source, also follow the [source guidance](src/AGENTS.md).
