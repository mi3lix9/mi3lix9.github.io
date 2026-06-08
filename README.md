# Ali Al-Shaikh — Portfolio

A fast, responsive developer portfolio built with **Astro 5** and **Tailwind CSS v4**.
Public GitHub repositories are fetched live at build time and rendered as static HTML
— so the deployed site is fully static (zero client JS beyond a small scroll-reveal
enhancement) and loads instantly.

## Stack

- **Astro 5** — static site generation
- **Tailwind CSS v4** — styling via `@tailwindcss/vite`
- **@astrojs/sitemap** — auto-generated `sitemap-index.xml`
- Dark, minimal design · mobile + desktop responsive · SEO + Open Graph + JSON-LD

## Develop

```bash
npm install
npm run dev      # http://localhost:4321
```

## Build

```bash
npm run build    # outputs to dist/
npm run preview  # preview the production build locally
```

## Editing content

- **Resume content** (profile, experience, featured projects, skills, education):
  `src/data/resume.ts`
- **GitHub fetching** (username, filtering, sorting): `src/lib/github.ts`
- **Layout / SEO meta**: `src/layouts/Layout.astro`
- **Page sections**: `src/pages/index.astro`

The GitHub username is set in `src/lib/github.ts` (`USERNAME = "mi3lix9"`). Forks and
archived repos are excluded; repos are sorted by stars, then most recently updated, and
the top 9 are shown.

### Optional: higher GitHub rate limit in CI

The build hits the unauthenticated GitHub API (60 req/hour per IP), which is plenty for
a single build. To raise the limit, set a `GITHUB_TOKEN` env var (a fine-grained PAT
with public read access) in your Vercel project settings.

## Deploy (Vercel)

1. Push this repo to GitHub.
2. Import it in Vercel — it auto-detects Astro (`vercel.json` is included).
3. Set your production domain, then update `site:` in `astro.config.mjs` to match
   (used for canonical URLs and the sitemap).

Every deploy re-fetches your repos, so the project grid stays current. Re-deploy (or add
a deploy hook / cron) whenever you want it refreshed.
