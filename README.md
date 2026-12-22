# saitenntaisei.github.io

Astro portfolio for [saiten.cc](https://saiten.cc/). Astro renders the React
components to static HTML at build time. Pages work without client-side React.

## Local development

Use Node.js LTS. With mise activated in your shell, run `mise install` for
initial setup. Run `mise upgrade node` to refresh an existing installation
while keeping `node = "lts"` in `mise.toml`.
If `mise alias get node lts` still shows an older major version, update mise itself to get the current LTS alias.

```sh
npm ci
npm run dev
```

Open the URL Astro prints in the terminal. To test and preview the production build, run

```sh
npm test -- --run
npm run build
npm run preview
```

Vitest runs the component tests and builds the site in a temporary directory to
check the generated pages. The preview server serves `docs/` on port 4173.

## Editing projects

1. Add the image or video to `public/material/`.
2. Edit or copy an entry in `src/content/projects.json`. Give each project a
   unique lowercase, hyphen-separated `id` and set `media.src` to
   `/material/<filename>`. The collection schema is in `src/content.config.ts`.
3. Check the links on `/` and `/projects/`. Astro generates a detail page at
   `/projects/<id>/` for each entry, for example `/projects/nixie-clock/`.

The home page redirects older bookmarks such as `/#/projects` and
`/#/projects/vfd-gps-clock` to their corresponding pages. Keep existing IDs
stable to preserve these links.

## GitHub Pages

`npm run build` regenerates `docs/`, including the domain in `public/CNAME`.
Edit the source files and rebuild to update this directory.

`npm run deploy` builds the site, stages `docs/`, commits all staged changes on
the current branch, and runs `git push origin main`. Before publishing, review
`git status` and verify the configured GitHub Pages source.
