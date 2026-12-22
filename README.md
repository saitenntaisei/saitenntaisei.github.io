# saitenntaisei.github.io

Personal portfolio for [saiten.cc](https://saiten.cc/), built with Astro, React, and Tailwind CSS.

## Development

Requires Node.js LTS (`mise install` if using [mise](https://mise.jdx.dev/)).

```sh
npm ci
npm run dev        # Start dev server
npm test -- --run  # Run tests
npm run build      # Build static site into docs/
npm run preview    # Preview docs/ on http://localhost:4173
```

## Structure

- `src/pages/` — Astro routes (`/`, `/projects/`, `/projects/<id>/`)
- `src/components/`, `src/code/` — React components rendered to static HTML at build time
- `src/content/projects.json` — Project entries (validated by `src/content.config.ts`)
- `public/` — Static assets (`material/`, `CNAME`)
- `docs/` — Generated output for GitHub Pages (do not edit manually)

## Adding a project

1. Place media in `public/material/`.
2. Add an entry to `src/content/projects.json` (generates `/projects/<id>/`).

## Deployment

`npm run deploy` builds `docs/`, commits, and pushes to `main` (GitHub Pages serves `/docs` from `main`).
