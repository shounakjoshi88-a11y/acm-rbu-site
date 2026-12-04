<p align="center">
  <img src="../themes/classic/media/acm-logo-200.png" width="64" height="64" alt="ACM logo">
</p>

<h1 align="center">Themes</h1>

<p align="center">Every live page of the site lives in this one master folder.</p>

![Theme folder map](../docs/assets/site-map.svg)

| Folder | URL | Build type | Guide |
| --- | --- | --- | --- |
| `classic/` | `/` | `files`, fixed list plus `media/` | [README](classic/README.md) |
| `city-fold/` | `/next/` | `folder`, whole folder copied | [README](city-fold/README.md) |
| `_template/` | none | ignored, starting point | [README](_template/README.md) |

## How registration works

`site.config.mjs` at the repo root is the only place that knows which themes exist. Each entry has four jobs:

- `slug` sets the URL path. Empty means the site root.
- `label` is a human label used in build logs.
- `source` points at the folder under `themes/`.
- `type` says how to copy it. `files` copies a named list plus named folders. `folder` copies everything.

The root build copies each theme's assets into `public/`. `tools/generate-pages.mjs` extracts scripts, styles and metadata into `generated/`. The React components in `components/classic/` and `components/city/` render the registered routes, which Next.js exports to `dist/`. `build.mjs` also checks that no folder under `themes/` was forgotten. A forgotten folder is a build error on purpose. Nothing silently disappears.

## Add a theme

![Add a theme](../docs/assets/add-theme.svg)

```bash
cp -r _template my-theme
```

Then:

1. Edit `my-theme/index.html`. Add `style.css`, `script.js` and `assets/` inside your folder. Use relative links such as `assets/photo.jpg`.
2. Add an entry to `../site.config.mjs`:
   ```js
   { slug: "my-theme", label: "My theme", source: "themes/my-theme", type: "folder" }
   ```
3. Add a link to `NAV` in `../site.config.mjs` and a `<url>` entry to `classic/sitemap.xml` if the page is public.
4. Add a link inside the page back to `/`.
5. Add `components/my-theme/MyThemePage.tsx` with real React components, then add `app/my-theme/page.tsx` that renders it.
6. From the repo root, run `npm run build`. Check `dist/my-theme/index.html`.

## Working on an existing theme

Read its own README before editing. The two active themes work very differently:

- **Classic** is a set of small source files. Its hero is a WebGL canvas that draws a morphing ink mark from code. The page content is plain HTML.
- **City fold** is a single HTML file. Its script holds the content data and builds every section, including the 3D book, the painted spreads and the sailing boat.

Keep the page self-contained unless you have a reason to split it. The build copies the whole folder, so new assets inside it ship automatically.

Folders starting with `_` are ignored. Old work belongs in `archive/`, not here.

