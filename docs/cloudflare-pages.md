# Cloudflare Pages Deployment

Every push to `master` runs the content checks and builds the site. After a successful build, GitHub Actions deploys automatically only if the push touched site source, public assets, build plugins, build or dependency configuration, or the deployment workflow itself. Documentation, agent guidance, and standalone lint configuration do not trigger deployment on their own.

To deploy manually, open **Actions → Deploy to Cloudflare Pages → Run workflow** and select `master`. A manual run builds and deploys even if no deployment inputs changed.

## Configuration

### Cloudflare Credentials

- **Account ID**: From Cloudflare dashboard (right sidebar)
- **API Token**: From the [Cloudflare API tokens page](https://dash.cloudflare.com/profile/api-tokens)
  - Template: Edit Cloudflare Workers
  - Permission: Account → Cloudflare Pages → Edit

### GitHub Secrets

Repository secrets required:

- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`

### Pages Project

- Auto-created on first deployment
- Project name: `website`
- Build: GitHub Actions (not Cloudflare)
- Source: `dist/` directory

## GitHub Actions Workflow

See [`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml).

- **Verify and build** installs dependencies and runs `npm run build`, which type-checks the site before building it. When a deployment is due, it uploads `dist` as a workflow artifact.
- **Deploy to Cloudflare Pages** runs only after verification succeeds and a deployment is due. It downloads the same `dist` artifact and deploys it with Wrangler without rebuilding.

Update the workflow's deployment change check when adding or moving a production build input. Changes to `package.json` or `package-lock.json` trigger deployment because build dependencies are installed from them.

## Domain

Cloudflare-registered domain with automatic DNS configuration.

Custom domain added in Pages project → **Custom domains**.

## Environment Variables

`VITE_HOSTNAME` is set in the GitHub Actions workflow, which builds the files. Cloudflare Pages serves the uploaded output.

## URLs

- Custom domain: `https://joeltankam.com`
- Check the Pages project dashboard for the assigned `pages.dev` domain and preview URLs.

## Troubleshooting

- Build failures: Check GitHub Actions logs
- Deploy failures: Verify API token/account ID in secrets
- Domain issues: Verify DNS configuration in Cloudflare
