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

VS Code offers the [workspace extension recommendations](../.vscode/extensions.json). Shared agent guidance lives in [AGENTS.md](../AGENTS.md); [CLAUDE.md](../CLAUDE.md) imports it for Claude environments that load that file.
