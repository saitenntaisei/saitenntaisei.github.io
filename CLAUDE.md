# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

This is an Astro + React personal portfolio site (user GitHub Pages: `saitenntaisei.github.io`, custom domain `saiten.cc`). For human-facing contributor guidelines (commit style, PR expectations, coding conventions), read `AGENTS.md` — it is authoritative and not duplicated here.

Use **Node.js LTS** as configured in `mise.toml`. Run `mise install` for initial setup or `mise upgrade node` to update Node.js, then install dependencies with `npm ci`.

## Common commands

- `npm run dev` — Astro dev server (open the URL printed in the terminal)
- `npm test` — Vitest in watch mode (jsdom + Testing Library)
- `npm test -- --run` — single-pass run for CI / agents
- `npm test -- src/components/HomeFile.test.jsx` — run a single test file
- `npm test -- -t "renders profile struct fields"` — run a single test by name
- `npm run build` — Astro production build into `docs/`
- `npm run preview` — serve the built `docs/` on port 4173
- `npm run deploy` — `npm run build` + commits `docs/` and `git push origin main` (GitHub Pages publishes from `main` `/docs`)

## Architecture

- **Routing** uses static Astro pages in `src/pages/` with `src/layouts/Layout.astro`. React components in `src/components/` render at build time without hydration.
  - `index.astro` renders `HomeFile` at `/`. An inline script redirects legacy `#/projects` and `#/projects/<id>` bookmarks to known paths on load and hash changes. Section links like `#L-about` use native anchors.
  - `projects/index.astro` renders `ProjectHeaderFile` at `/projects/` with the project enums, struct and links.
  - `projects/[slug].astro` uses `getStaticPaths()` to render `ProjectFile` at `/projects/<id>/` for each project.
- **Project data** lives in `src/content/projects.json`. The schema in `src/content.config.ts` validates the collection, and `src/projects.js` loads and sorts entries by ID.
- **Code-style primitives** live in `src/code/`:
  - `Token.jsx` — typed span (`kind="kw|ty|fn|st|cm|nm|pp"`) → GitHub Dark color
  - `tokens.js` — kind → CSS class map
  - `Line.jsx` — gutter line number + content; `id` becomes the scroll anchor target
  - `HeaderBar.jsx` — sticky `#include` link to `/projects/` on line `1`
  - `StickyHeader.jsx` — generic sticky-row helper (line `1`); `HeaderBar` is built on top
  - `CodeShell.jsx` — outer dark wrapper with hazard-striped flanks + rounded code box; accepts `hero` and `footer` slots
  - `Footer.jsx` — full-width social-icon + copyright footer (rendered outside the hazard area)
- **Shared data**: `src/skillData.js` exports `LANGS` / `TOOLS`. `HomeFile` maps over it; `ProjectHeaderFile`'s enum body still hand-mirrors the values — keep them in sync.
- **Styling**: Tailwind utility classes only. Code-themed pages are dark-only by design (no Tailwind `dark:` toggle on those views).
- **Static assets** (`/saiten.png`, `/x.png`, `/github.png`, `/logo/*.png`, `/material/*`) live in `public/` and are referenced with absolute root paths in JSX.
- **Custom domain**: `public/CNAME` contains `saiten.cc` and is copied to `docs/CNAME` on every build.

## Hand-numbered `<Line n={N}>` JSX

The code listings in `src/components/*.jsx` use literal line numbers and computed offsets for variable-length sections. Inserting or removing a line can affect every subsequent number in the file. After non-trivial edits to a page, invoke the `line-renumber-auditor` subagent (`.claude/agents/`) — it grep-walks the sequences and flags gaps / duplicates / non-monotonic runs.

## Code-themed conventions

- The C++ shown in pages is decorative pseudo-code. `Lang::C++`, `void main()` (non-standard return), `struct Internship { ... }`, `Project::PersonalProject` etc. are intentionally non-compilable — do not "fix" non-standard syntax.
- Every `<a target="_blank">` carries `rel="noopener noreferrer"` (Footer + project repo links).

## Build output in `docs/`

`astro.config.mjs` sets `outDir: './docs'` so GitHub Pages can serve the build directly from `docs/` on the publish branch. **Do not hand-edit files in `docs/`** — they are regenerated on every build, including `CNAME` (which is sourced from `public/CNAME`).

## Tailwind content globs

`tailwind.config.js` `content` is `["./src/**/*.{astro,js,jsx,ts,tsx}"]`. If you introduce a new file type or directory that contains class names (e.g. MDX, a sibling source folder), add it to `content` or the classes will be purged from the production build.

Note: `src/code/Token.jsx` uses arbitrary-color classes like `text-[#ff7b72]`. Tailwind's JIT picks them up from source, so they survive the purge as long as the source file matches the `content` glob.

## Testing notes

- `vitest.config.js` sets the default test environment to jsdom and loads `src/setupTests.js`.
- `src/setupTests.js` registers `@testing-library/jest-dom` matchers and an `afterEach(cleanup)` so DOM state does not leak between tests.
- Component tests live next to the source as `*.test.jsx`. Assert link targets using `href` because jsdom does not navigate on click.
- `tests/site.test.js` runs Astro's build in Node with temporary output under `.astro/`. It checks the generated pages and runs the home page's legacy redirect script with a mock location. Dispatch a `hashchange` event after updating the mock hash to exercise the listener.

## Project automation (`.claude/`)

- **Hooks** (`.claude/hooks/`): `PreToolUse` blocks any `Edit`/`Write` to `docs/`; `PostToolUse` runs `vitest related --run <file>` on `src/**/*.jsx` edits.
- **Skills** (`.claude/skills/`): `visual-smoke` (dev server + Playwright at 1280/375), `deploy-check` (test/build/Pages-source verify before `npm run deploy`).
- **Subagents** (`.claude/agents/`): `line-renumber-auditor`, `a11y-reviewer`.
- **MCP** (`.mcp.json`): `context7` for live React / Vite / Tailwind / Vitest docs.

## Specs and plans

- `specs/` — design specs written during brainstorming (e.g. `2026-05-07-code-themed-ui-design.md`)
- `plans/` — implementation plans driven by those specs

These directories are kept outside `docs/` so the Astro build (which empties `docs/`) does not delete them.
