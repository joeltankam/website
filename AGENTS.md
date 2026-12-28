# Repository guidance

- This is a personal Vue/Vite site. Do not create or publish personal content without explicit approval.
- Use npm and keep `package-lock.json` in sync. Run `npm ci` to install, `npm run type-check` and `npm run build` to verify, and `npm run dev` to preview.
- Preserve public URLs, feed formats, and integration behavior unless the user approves a change. Check affected routes and generated output when changing routing, metadata, or Markdown handling.
- A push to `master` triggers the production deployment workflow. Keep unapproved visual changes and local content fixtures out of that branch.
- Start with the [maintenance documentation](docs/README.md) for site configuration and deployment.
