# UGS Dashboard site

Source for the documentation site of UGS Dashboard, built with [VitePress](https://vitepress.dev).

## Work on the site

```bash
npm install
npm run docs:dev      # live preview with hot reload
npm run docs:build    # production build into docs/.vitepress/dist
npm run docs:preview  # serve the production build locally
```

Pages are Markdown files under `docs/`. The navigation and sidebar are in `docs/.vitepress/config.mts`.

## Publish

Pushing to `main` builds and deploys the site to GitHub Pages through `.github/workflows/deploy.yml`.

One-time setup on the GitHub repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

The site's address is `https://<account>.github.io/<repository>/`. If the repository name isn't `ugs-dashboard`, change `REPO` at the top of `docs/.vitepress/config.mts`.

## Keeping it accurate

`docs/plugins/developer-guide.md` is adapted from `ugs-pendant/PLUGIN_API_REVISED.md` in the fork. When the plugin API changes, update it here as well.
