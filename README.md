# Farhang: portfolio

Personal portfolio site. Bilingual (English at `/`, German at `/de/`), fully static, built with
[Astro](https://astro.build), Tailwind CSS v4, MDX content and small Svelte islands for interactive demos.

## Run locally

Requires Node.js 22.12 or newer (see `.nvmrc`).

```bash
npm install
npm run dev       # dev server at http://localhost:4321
npm run build     # static build into dist/
npm run preview   # serve the built site locally
```

## Project structure

```text
public/
  fonts/            Self-hosted fonts (Instrument Serif, Inter) + licenses
  demos/            Demo clips (MP4/WebM), served as-is
  favicon.svg
  cv.pdf, de/lebenslauf.pdf   Downloadable CVs
src/
  assets/images/    Images processed by Astro (WebP/AVIF, resized, lazy loaded)
  config/site.ts    Repo URL, personal links, Persian chapter markers
  data/profile.ts   Skills, experience and education (bilingual), from the CV
  components/       Astro components (Hero, Chapter, SiteHeader, SiteFooter, ...)
    islands/        Svelte components that hydrate in the browser
    demos/          Interactive project demos (before/after slider, etc.)
  content/
    projects/       One MDX file per project  <-- add projects here
  i18n/
    config.ts       Languages and locale tags
    translations/   All UI strings: en.ts (source of truth), de.ts
    utils.ts        Translation and localized-path helpers
  layouts/          Page shells (<head>, meta, hreflang)
  pages/            Routes. /de/ mirrors the English routes
  views/            Page bodies shared by EN and DE routes
  styles/global.css Tailwind import, design tokens, @font-face
  content.config.ts Project schema (validated at build time)
docs/
  design.md         Design direction, tokens and rules
  story.md          The home page story, chapter by chapter
```

## Add a project

1. Create `src/content/projects/<slug>.mdx`. The file name becomes the URL (`/projects/<slug>/`).
2. Fill in the frontmatter. Text fields take `en` (required) and `de` (optional, falls back to English):

```yaml
---
title: My Project
tagline:
  en: One line that says what it does.
  de: Eine Zeile, die sagt, was es tut.
problem:
  en: What was broken or missing.
approach:
  en: What I built and how.
result:
  en: What changed. Real numbers only.
stack: [Python, FastAPI]
topics: [CV]            # one of: CV, NLP, Healthcare, Automation, RecSys, RL, Web
demo:
  type: none            # live | gif | video | none (see src/content.config.ts)
githubUrl: https://github.com/...   # optional
liveUrl: https://...                # optional
featured: false         # true = large card on the home page (keep 3 to 4)
order: 10               # lower comes first
---

Optional longer write-up in MDX.
```

3. Run `npm run dev`. If a field is missing or wrong, the build stops and names the file and field.

To hide a project without deleting it, set `draft: true`.

## Translations

All interface text lives in `src/i18n/translations/`. `de.ts` is type-checked against `en.ts`, so a
missing German string is a build error. Copy rule for both languages: no em dashes.

## Social preview images

The link previews (LinkedIn, Slack, WhatsApp) use `public/og/en.jpg` and `public/og/de.jpg`.
They are rendered from the hero image and the headline in the translation files. Re-run after
changing either:

```bash
node scripts/render-og.mjs
```

This needs Playwright with Chromium (`npx playwright install chromium`). It is a one-off tool,
not a dependency of the site.

## Quality checks (Phase 6)

Measured with Lighthouse 13.6 on the live site (mobile: simulated slow 4G and a mid-range phone):

| Page | Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|---|
| `/` mobile | 100 | 100 | 100 | 100 |
| `/` desktop | 100 | 100 | 100 | 100 |
| `/de/` mobile | 100 | 100 | 100 | 100 |
| `/de/` desktop | 100 | 100 | 100 | 100 |

axe-core (WCAG 2.1 AA + best practices): 0 violations on `/`, `/de/` and `/404`, desktop and mobile.
Text over the hero photo was measured separately against the actual pixels behind it:
every line is at least 5.7:1 (WCAG AA needs 4.5:1).

## Deploy

Live at **https://farhangkhanjani.com**. Vercel deploys every push to `main` automatically (about 90 seconds).
Vercel detects Astro: build command `npm run build`, output directory `dist`.

## License

Code: [TODO: license]. Fonts (Instrument Serif, Inter, Vazirmatn): SIL Open Font License, see `public/fonts/`.
