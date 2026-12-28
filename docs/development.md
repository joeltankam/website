# Development

The site uses Vue, TypeScript, Vite, and Tailwind CSS. Use Node.js 26 LTS as specified in [.node-version](../.node-version), and use npm with the checked-in lockfile. The [deployment workflow](../.github/workflows/deploy.yml) reads the same Node version file.

```sh
npm ci
npm run dev
npm run type-check
npm run build
npm run preview
```

The dev server defaults to `http://localhost:5173`. The production preview serves the built `dist` directory. `/og-preview` only exists in development.

## Configuration

[site.config.ts](../site.config.ts) contains defaults for the site's hostname, metadata, social profiles, and Buttondown username. The deployment workflow sets `VITE_HOSTNAME` for the build. Generated feeds and the sitemap use the configured hostname; page metadata may instead use the browser's origin.

[tailwind.css](../tailwind.css) limits utility detection to website inputs so docs and agent instructions do not affect production CSS.

VS Code offers the [workspace extension recommendations](../.vscode/extensions.json), including EditorConfig and markdownlint. [`.editorconfig`](../.editorconfig) defines editor defaults, and [`.gitattributes`](../.gitattributes) normalizes text to LF in Git.

Shared agent guidance lives in [AGENTS.md](../AGENTS.md), with more specific [site source guidance](../src/AGENTS.md). [CLAUDE.md](../CLAUDE.md) and [Claude's scoped rule](../.claude/rules/site.md) import these files. [Copilot's repository instructions](../.github/copilot-instructions.md) and [scoped instructions](../.github/instructions/site.instructions.md) point to the same guidance.

## Advisory content checks

- `npm run check:markdown` checks Markdown formatting with [markdownlint](https://github.com/DavidAnson/markdownlint). It includes agent instructions and skips Git-ignored files. To apply supported fixes, run `npm run check:markdown -- --fix` and review the diff.
- `npm run check:spelling` checks Markdown, Vue files, and the HTML entry point. Add intentional names and terms to [cspell.json](../cspell.json) rather than disabling the check for a whole file.
- `npm run check:links` checks static links and assets in those same sources. It reports missing local targets and definite HTTP errors separately from fetch failures, authentication, and rate limits. It does not evaluate runtime link expressions or validate fragment IDs.

The [content checks workflow](../.github/workflows/content-checks.yml) runs these commands separately from deployment. The checks report findings without blocking GitHub Actions or Cloudflare deployments.
