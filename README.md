# saitenntaisei.github.io

Personal portfolio for [saiten.cc](https://saiten.cc/), built with Astro and scoped CSS.

## Development

Requires Node.js LTS (`mise install` if using [mise](https://mise.jdx.dev/)).

```sh
npm ci
npm run dev        # Start dev server
npm test           # Build and test the generated HTML with Node.js
npm run build      # Build static site into docs/
npm run preview    # Preview docs/ on http://localhost:4173
```

## Structure

- `src/pages/` — Astro routes (`/`, `/projects/`, `/projects/<id>/`)
- `src/components/` — Shared Astro components
- `src/index.css` — Global styles and shared colors. Page and component styles live in scoped `<style>` blocks.
- `src/layouts/Layout.astro` — Shared page layout
- `src/content/projects.json` — Project entries validated when Astro generates the project pages
- `src/content/skills.json` — Languages and tools shared by the home page and project index
- `public/` — Static assets (`material/`, `CNAME`)
- `docs/` — Generated output for GitHub Pages (do not edit manually)

All pages are static HTML with no client-side JavaScript.

## Adding a project

1. Place media in `public/material/`.
2. Add an entry to `src/content/projects.json` (generates `/projects/<id>/`).

## Deployment

On every push to `main`, GitHub Actions automatically deploys to GitHub Pages after the tests and build pass. Do not commit `docs/`.

To redeploy the remote `main` branch manually, run `npm run deploy` with an authenticated GitHub CLI. This command does not commit or push local changes.
