# Luuster website

Landing page and user documentation for **Luuster**, an early-stage multiplatform client for Music Assistant.

The site combines:

- custom Astro pages for the product website;
- Starlight for user documentation;
- a GitHub Actions workflow for GitHub Pages;
- base-path-safe links for project Pages testing;
- a documented switch to `https://luuster.app`.

## Run locally

Requires Node.js 22.12 or newer.

```bash
npm install
npm run dev
```

Open <http://localhost:4321>.

## Validate

```bash
npm run check
npm run build
npm run preview
```

## Test on GitHub Pages

1. Create a repository under `byteworkshop` (recommended: `luuster-site`).
2. Copy this project into it and push to `main`.
3. Go to **Settings → Pages**.
4. Select **GitHub Actions** as the source.
5. The included workflow deploys to `https://byteworkshop.github.io/<repository-name>/`.

The workflow derives the repository base path automatically.

## Switch to `luuster.app`

1. Rename `public/CNAME.example` to `public/CNAME`.
2. Edit `.github/workflows/deploy-pages.yml`:

```yaml
env:
  SITE_URL: https://luuster.app
  BASE_PATH: ''
```

3. Add `luuster.app` in the repository’s Pages settings.
4. Configure the required DNS records and enable HTTPS.

## Content map

- `src/pages/index.astro`: landing page
- `src/styles/landing.css`: landing-page design
- `src/content/docs/docs/`: user documentation
- `src/styles/starlight.css`: documentation branding
- `astro.config.mjs`: Starlight navigation and site configuration

## Before public launch

- Replace interface concepts with current Luuster screenshots.
- Confirm every feature claim against a released build.
- Add real download links.
- Add privacy, trademark, license, and support policies.
- Check that repository links match the final public organization structure.
