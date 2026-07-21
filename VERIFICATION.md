# Verification

Verified on 2026-07-21 with:

- Node.js 22.16.0
- npm 10.9.2
- Astro 7.1.3
- Starlight 0.41.3

## Checks run

```bash
npm ci
npm run check
npm run build
SITE_URL=https://byteworkshop.github.io BASE_PATH=/luuster-site npm run build
```

Results:

- `astro check`: 0 errors, 0 warnings, 0 hints
- local root production build: successful
- GitHub project Pages production build: successful
- 12 static pages generated
- Starlight Pagefind search index generated
- sitemap generated
- 218 generated root-relative asset/page references checked
- no missing base prefixes found
- no missing generated local targets found

## Visual inspection

The landing page and Starlight documentation home were rendered in a headless Chromium browser for inspection. The landing page was also reviewed at its mobile breakpoint.

## Expected preview limitation

The landing-page app frames are explicitly labeled interface concepts. Replace them with current Luuster screenshots before presenting the site as a release website.
