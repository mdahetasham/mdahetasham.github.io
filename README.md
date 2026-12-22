# Mohammed Ahetasham Uddin — Portfolio

Personal portfolio of **Mohammed Ahetasham Uddin**, Client Relations Associate at [F9XR Team](https://f9xr.org/), focused on client relations, local SEO, AI-powered web design, and content workflows. Built with Astro, React, and Tailwind CSS and deployed to GitHub Pages at **https://mdahetasham.github.io/**.

## Getting started

Requires **Node.js >= 20** and **pnpm >= 9** (pnpm is enforced by the `preinstall` script).

```bash
pnpm install
pnpm dev          # http://localhost:4321
pnpm run build    # astro check && astro build
pnpm preview
```

## Customizing content

Almost all personal details, links, expertise, and featured articles live in a single file: **`src/site.ts`**. Update it to change your name, bio, social links, skills, or writing without touching component markup.

- `src/layouts/Layout.astro` — SEO metadata, canonical URL, Open Graph / Twitter cards, and JSON-LD structured data (`Person`, `Organization`, `WebSite`).
- `src/components/writing.astro` — featured articles and `ItemList` structured data.
- `src/pages/sitemap.xml.ts`, `src/pages/404.astro`, `scripts/seo-check.mjs` — dynamic sitemap, custom 404 page, and post-build SEO regression guard.
- `public/og.image.png`, `public/favicon.png`, `public/robots.txt`, `public/llms.txt` — social and crawler assets.
- `astro.config.mjs` — `site` is set to `https://mdahetasham.github.io` with `base: "/"` for a GitHub Pages user site.

## Optional environment variables

Copy `.env.example` to `.env` to configure optional features. All variables must be prefixed with `PUBLIC_` so Astro exposes them to client-side code.

| Variable | Purpose |
| --- | --- |
| `PUBLIC_FORMSPREE_ENDPOINT` | Formspree form URL (e.g. `https://formspree.io/f/xxxx`). When unset, the contact form opens the visitor's email app instead. |
| `PUBLIC_FIREBASE_*` | Firebase project config for the Firestore like counter. When unset, the like button is hidden so the site builds and runs cleanly without secrets. |

To enable these on GitHub Pages, add the same variables as repository **Settings → Secrets and variables → Actions → Secrets**. The CI and deploy workflows pass them into the build.

## Deployment

`.github/workflows/deploy-pages.yml` builds with `pnpm run build` and deploys `./dist` on every push to `main` (also runnable manually via `workflow_dispatch`). Ensure **Settings → Pages → Build and deployment → Source** is set to **GitHub Actions**.

## SEO built in

- Unique, descriptive `<title>`, meta description, keywords, author, and canonical URL
- Open Graph and Twitter Card tags with a custom 1200×630 social image
- JSON-LD structured data: `Person`, `WebSite`, and `ItemList` of featured articles
- Semantic landmarks (`header`, `nav`, `main`, `footer`, `article`, `time`), skip link, and accessible interactive controls
- `robots.txt`, `sitemap.xml`, reduced-motion support, and zero placeholder content

## Credits

Based on the [DarkMinimal](https://themewagon.github.io/dark-minimal/) template by [Andres Hernandez](https://github.com/Gothsec), distributed by [ThemeWagon](https://themewagon.com) under the MIT License.
