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
- `src/content/` — Portfolio data in YAML
- `src/content.config.ts` — Astro content collection loaders and validation schemas
- `public/` — Static assets (`material/`, `CNAME`)
- `docs/` — Generated output for GitHub Pages (do not edit manually)

All pages are static HTML with no client-side JavaScript.

## Editing the portfolio

Edit the YAML files in `src/content/`. Run `npm test` to validate the data and check the generated pages. Line numbers update automatically when lists change.

| File | What it controls |
| --- | --- |
| `profile.yaml` | Name, school, grade, affiliations and footer links |
| `experience.yaml` | The `Internships[]` and `PartTimeJobs[]` arrays |
| `skills.yaml` | Enum declarations in `project.h` and the home page's `Skills[]` array |
| `projects.yaml` | Project links, detail pages, media and repository URLs |

### Enums and skills

In `skills.yaml`, `enums` defines the available members in declaration order. Keep `Hardware`, `Lang` and `Tool` because the site references them. The separate `skills` list selects which languages and tools appear on the home page and in which order.

```yaml
enums:
  Hardware: [VfdTube, Rp2040, Gps, NixieTube]
  Lang: [Cpp, Python, Rust, Go]
  Tool: [Kicad, Inventor]
skills:
  - type: Tool
    member: Kicad
  - type: Lang
    member: Go
```

Skill entries use `Lang` or `Tool`. Project stack entries use `Hardware` or `Lang`. Each member must exist in the matching enum.

### Experience

Add rows to `internships` or `partTimeJobs` in `experience.yaml`. Each list keeps its own order. Use the full English month name and a positive whole number of `days` or `weeks`. Use `[]` for an empty list.

```yaml
internships:
  - company: DeNA
    year: 2023
    month: September
    unit: days
    duration: 3
partTimeJobs: []
```

### Profile

In `profile.yaml`, add organization names to `affiliations`. Each item in `socials` needs a `label`, an HTTP or HTTPS `href`, and a root-relative icon path in `src`. Use `invert: true` for dark icons.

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

## Deployment

On every push to `main`, GitHub Actions automatically deploys to GitHub Pages after the tests and build pass. Do not commit `docs/`.

To redeploy the remote `main` branch manually, run `npm run deploy` with an authenticated GitHub CLI. This command does not commit or push local changes.
