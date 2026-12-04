<p align="center">
  <img src="themes/classic/media/acm-logo-200.png" width="88" height="88" alt="ACM RBU site logo">
</p>

<h1 align="center">ACM RBU Student Chapter website</h1>

<p align="center">
  <img src="docs/badges/nodejs.svg" height="20" alt="Node.js 22 or newer">
  <img src="docs/badges/vercel.svg" height="20" alt="Deploys on Vercel">
  <img src="docs/badges/license-mit.svg" height="20" alt="MIT license">
</p>

<p align="center">One site, one build, one deployment. Plain static HTML, CSS and JavaScript.</p>

![Repository map](docs/assets/site-map.svg)

## Live themes

| Theme | URL | Source | What it is |
| --- | --- | --- | --- |
| Classic | `/` | `themes/classic/` | Paper and ink page with the chapter record |
| City fold | `/next/` | `themes/city-fold/` | Animated pop-up storybook landing page |

The **Classic / City fold** switch in either page header moves between them.

## Quick start

You need Node.js 22 or newer.

```bash
# from this folder
npm run build        # writes dist/
npm run serve        # serves dist/ at http://127.0.0.1:4174
```

There is no install step for the site itself. The archived engine has its own dependencies, but it is not built or deployed.

## Folder map

| Path | Purpose |
| --- | --- |
| `themes/` | Master folder. Every live theme lives here. |
| `themes/classic/` | Classic page source. Sitemap lives here. |
| `themes/city-fold/` | City fold page and its faculty photos. |
| `themes/_template/` | Copy this to start a new theme. Ignored by the build. |
| `site.config.mjs` | Theme registry and navigation. Connect new pages here. |
| `build.mjs` | Copies every registered theme into `dist/`. |
| `vercel.json` | Deploy settings, redirects and cache headers. |
| `serve.mjs` | Local preview server. |
| `archive/` | Old engines and design files, not built. See `archive/README.md`. |
| `docs/` | Diagrams, badges and design notes. |

## Add a theme

![How to add a theme](docs/assets/add-theme.svg)

1. Copy the template:
   ```bash
   cp -r themes/_template themes/my-theme
   ```

2. Put your page in `themes/my-theme/index.html`. Add `style.css`, `script.js` and `assets/` inside that folder. Use relative links such as `assets/photo.jpg`, because the whole folder is copied to `dist/my-theme/`.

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

