---
title: Website maintenance
description: Run, edit, deploy, and later move the Luuster site from a GitHub project URL to luuster.app.
---

This website combines custom Astro landing pages with Starlight documentation.

## Local development

```bash
npm install
npm run dev
```

The local site is available at `http://localhost:4321` by default.

## Production check

```bash
npm run check
npm run build
npm run preview
```

## GitHub Pages test deployment

The included workflow builds the repository as a GitHub project Pages site:

```text
https://byteworkshop.github.io/<repository-name>/
```

In the GitHub repository:

1. Open **Settings → Pages**.
2. Set **Source** to **GitHub Actions**.
3. Push the site to the `main` branch.
4. Open the deployment URL from the workflow or Pages settings.

## Move to luuster.app

When DNS is ready:

1. Copy `public/CNAME.example` to `public/CNAME`.
2. Change the workflow environment to:

```yaml
SITE_URL: https://luuster.app
BASE_PATH: ''
```

3. Configure `luuster.app` as the custom domain in GitHub Pages.
4. Add the required DNS records at the domain provider.
5. Enable **Enforce HTTPS** after GitHub provisions the certificate.

## Replace the mockups

The landing page mockups are intentionally implemented in HTML and CSS. Replace them with optimized screenshots under `public/screenshots/` once representative builds are available, and retain useful `alt` text for each image.
