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
- `src/content/projects.yaml` — Project entries shared by the home page, project index and detail pages
- `src/content/skills.yaml` — Languages and tools shared by the home page and project index
- `src/content.config.ts` — Astro content collection loaders and validation schemas
- `public/` — Static assets (`material/`, `CNAME`)
- `docs/` — Generated output for GitHub Pages (do not edit manually)

All pages are static HTML with no client-side JavaScript.

## Editing the portfolio

Edit the two YAML files directly. Run `npm test` to validate the data and check the generated pages.

### Projects

Place an image or video in `public/material/` and add a list item to `src/content/projects.yaml`. Choose a unique ID made of lowercase letters or digits, with optional hyphens between words. Astro sorts projects by ID and generates `/projects/<id>/`.

```yaml
- id: example-clock
  title: "Clock: prototype"
  stack:
    - type: Hardware
      member: Rp2040
    - type: Lang
      member: Cpp
  software: https://github.com/example/clock
  hardware: https://github.com/example/clock-pcb
  media:
    type: image
    src: /material/clock.jpg
    alt: Clock prototype on a workbench
```

Use `video` for a video or `image` for a still image. Quote strings containing `: ` or ` #` so YAML treats them as text.

### Skills

Add items to `languages` or `tools` in `src/content/skills.yaml`. Both pages keep the order within each list.

```yaml
languages:
  - Cpp
  - Go
tools:
  - Kicad
```

## Deployment

On every push to `main`, GitHub Actions automatically deploys to GitHub Pages after the tests and build pass. Do not commit `docs/`.

To redeploy the remote `main` branch manually, run `npm run deploy` with an authenticated GitHub CLI. This command does not commit or push local changes.
