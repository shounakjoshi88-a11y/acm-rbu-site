<p align="center">
  <img src="themes/classic/media/acm-logo-200.png" width="88" height="88" alt="ACM logo">
</p>

<h1 align="center">ACM RBU Student Chapter website</h1>

<p align="center">
  <img src="docs/badges/static-html.svg" height="20" alt="Static HTML, CSS and JavaScript">
  <img src="docs/badges/nodejs.svg" height="20" alt="Node.js 22 build tool">
  <img src="docs/badges/vercel.svg" height="20" alt="Deploys on Vercel">
  <img src="docs/badges/license-mit.svg" height="20" alt="MIT license">
</p>

<p align="center">One site, one build, one deployment. Plain static HTML, CSS and JavaScript.</p>

<p align="center">Node.js is only the local build tool. The old Next.js engine is kept in <code>archive/next-app/</code> and is not deployed.</p>

![Repository map](docs/assets/site-map.svg)

## Live themes

| Theme | URL | Source | Guide |
| --- | --- | --- | --- |
| Classic | `/` | `themes/classic/` | [README](themes/classic/README.md) |
| City fold | `/next/` | `themes/city-fold/` | [README](themes/city-fold/README.md) |

The **Classic / City fold** switch in either page header moves between them.

## How the two pages work

![Classic ink mark](docs/assets/classic-mark.svg)

The classic page draws its chapter mark in WebGL. `scene.js` does two passes: it ray-marches a small sculpture once per hexagonal cell, then stamps one hand-drawn glyph per cell using that light. Three forms trade places: stacked plates, a cube frame and the ACM chevron. The buttons under the mark choose the form. `site.js` handles the stepper and reveals rows as the reader scrolls. The artwork is generated in code, so no sprite sheet is loaded.

![City fold journey](docs/assets/city-fold.svg)

The city fold page is one self-contained HTML file. Its data object holds the copy, team, events and FAQs. Its script builds the page sections, then builds a CSS 3D book. A `fan()` function sets page angles and `matrix3d` transforms place the walls and floor. Five Canvas2D spreads are drawn from code: a smoke village, a steam city, an electric dawn, an infinite compute skyline and a paper boat journey. The boat follows a painted river, then sails out into the chapters below. Controls cover click, arrows, keyboard, swipe and a `Ctrl K` jump menu.

## Quick start

You need Node.js 22 or newer.

```bash
# from this folder
npm run build        # writes dist/
npm run serve        # serves dist/ at http://127.0.0.1:4174
```

There is no install step for the site itself. Archived engines have their own dependencies, but they are not built or deployed.

## Folder map

| Path | Purpose |
| --- | --- |
| `themes/` | Master folder. Every live theme lives here. [Guide](themes/README.md) |
| `themes/classic/` | Classic page source. Sitemap lives here. [Guide](themes/classic/README.md) |
| `themes/city-fold/` | City fold page and faculty photos. [Guide](themes/city-fold/README.md) |
| `themes/_template/` | Copy this to start a new theme. Ignored by the build. [Guide](themes/_template/README.md) |
| `site.config.mjs` | Theme registry and navigation. Connect new pages here. |
| `build.mjs` | Copies every registered theme into `dist/`. |
| `vercel.json` | Deploy settings, redirects and cache headers. |
| `serve.mjs` | Local preview server. |
| `archive/` | Old engines and design files, not built. [Guide](archive/README.md) |
| `docs/` | Logos, badges, diagrams and design notes. [Guide](docs/README.md) |

## Add a theme

![How to add a theme](docs/assets/add-theme.svg)

1. Copy the template:
   ```bash
   cp -r themes/_template themes/my-theme
   ```

2. Put your page in `themes/my-theme/index.html`. Add `style.css`, `script.js` and `assets/` inside that folder. Use relative links such as `assets/photo.jpg`.

3. Register it in `site.config.mjs`:
   ```js
   { slug: "my-theme", label: "My theme", source: "themes/my-theme", type: "folder" }
   ```

4. Connect it to the site:
   - Add a link to `NAV` in `site.config.mjs`.
   - Add a `<url>` entry to `themes/classic/sitemap.xml`.
   - Add a link inside the page back to `/`.

5. Build and check `dist/my-theme/index.html`.

The build fails on purpose if a folder under `themes/` is not registered. Folders whose names start with `_` are ignored.

The Classic theme uses `type: "files"` because it copies a fixed list. If you add a new CSS or JS file there, add its name to the `files` array in `site.config.mjs`. Add new folders to `dirs`.

Full contributor notes are in [`themes/README.md`](themes/README.md).

## Build and deploy

![Build pipeline](docs/assets/build-flow.svg)

`npm run build` runs `build.mjs`:

1. It empties `dist/`.
2. It reads `site.config.mjs`.
3. It copies each registered theme to `dist/<slug>/`. The Classic theme with `slug: ""` goes to the root of `dist/`.
4. It reports the total size.

Vercel uses the same script:

- Build command: `node build.mjs`
- Output directory: `dist`
- Framework: Other / `null`
- No install command is required

`vercel.json` also holds the permanent redirects from `/net.html` and `/net` to `/`. Every push to `main` builds and deploys automatically.

## Content rules

Do not invent facts. Names, roles, dates, events, questions and answers come from the chapter and its official site. The coordinator photos come from the RBU faculty site. The student photo URLs point at the chapter blog, which has been unreliable, so the page falls back to initials if a photo is missing.

Before changing a number, name or date, check the source with the chapter.

## Credits

The chapter words belong to ACM RBU Student Chapter, Ramdeobaba University, Nagpur. The City fold page was hand-authored and is kept as one self-contained HTML file. The old fold mechanism came from Dksie09/unfold, MIT license, kept in `archive/next-app/LICENSE`.
