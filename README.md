<p align="center">
  <img src="themes/classic/media/acm-logo-200.png" width="88" height="88" alt="ACM logo">
</p>

<h1 align="center">ACM RBU Student Chapter website</h1>

<p align="center">
  <img src="docs/badges/nextjs.svg" height="20" alt="Built with Next.js">
  <img src="docs/badges/nodejs.svg" height="20" alt="Node.js 22 build tool">
  <img src="docs/badges/vercel.svg" height="20" alt="Deploys on Vercel">
  <img src="docs/badges/license-mit.svg" height="20" alt="MIT license">
</p>

<p align="center">One site, one build, one deployment. A Next.js static export.</p>

<p align="center"><code>themes/</code> is the visual source of truth. The root Next.js app renders those themes at <code>/</code>, <code>/next/</code> and <code>/professional/</code> without changing how they look.</p>

![Repository map](docs/assets/site-map.svg)

## Live themes

| Theme | URL | Source | Guide |
| --- | --- | --- | --- |
| Classic | `/` | `themes/classic/` | [README](themes/classic/README.md) |
| City fold | `/next/` | `themes/city-fold/` | [README](themes/city-fold/README.md) |
| Professional | `/professional/` | `themes/professional/` | [README](themes/professional/README.md) |

The **Classic / City fold / Professional** switch in every page header moves between them.

All three pages are written as React components under `components/`. The classic page is completely hand-written React. The city fold page is a React shell whose own script still renders the chapter sections and runs the book, so the original animation code stays intact. The professional page renders its source HTML from `themes/professional/`, so that file stays the single source of truth.

## How the three pages work

![Classic ink mark](docs/assets/classic-mark.svg)

The classic page draws its chapter mark in WebGL. `scene.js` does two passes: it ray-marches a small sculpture once per hexagonal cell, then stamps one hand-drawn glyph per cell using that light. Three forms trade places: stacked plates, a cube frame and the ACM chevron. The buttons under the mark choose the form. `site.js` handles the stepper and reveals rows as the reader scrolls. The artwork is generated in code, so no sprite sheet is loaded.

![City fold journey](docs/assets/city-fold.svg)

The city fold page is one self-contained HTML file. Its data object holds the copy, team, events and FAQs. Its script builds the page sections, then builds a CSS 3D book. A `fan()` function sets page angles and `matrix3d` transforms place the walls and floor. Five Canvas2D spreads are drawn from code: a smoke village, a steam city, an electric dawn, an infinite compute skyline and a paper boat journey. The boat follows a painted river, then sails out into the chapters below. Controls cover click, arrows, keyboard, swipe and a `Ctrl K` jump menu.

![Professional palette](docs/assets/professional-palette.svg)

The professional page is a formal institutional layout. It uses solid ACM blue, white and black with no gradients, no shadows and no decorative rules between sections. Archivo handles headings and Inter handles body text, both self hosted in the theme. The overview at `/professional/` keeps things short: about, record, six domains with icons, the three latest events as cards whose notes slide up from the bottom on hover or focus, the crew and a contact band. Each overview links to a detailed page under `/professional/about/`, `/domains/`, `/events/`, `/team/` and `/contact/`. Those pages use the chapter's own reports in `resources/`, its verified FAQ text and its LinkedIn profile links. The detail pages include the Winter School speakers, Technofrenzy rounds, ECOTHON participation, a domain map, team structures and membership steps. One short reveal runs on the hero and reduced motion turns it off. Event photos are cropped WebP files at two widths with `srcset`. Every route publishes a canonical URL and social cards.

## Quick start

This is a **Next.js 16** app. Next.js needs Node.js 22 or newer to build it locally.

```bash
# from this folder
npm install          # installs Next.js and React
npm run dev          # local development after generating pages
npm run build        # writes dist/
npm run serve        # serves dist/ at http://127.0.0.1:4174
```

Archived engines have their own dependencies, but they are not built or deployed.

## CI and pull requests

Every pull request runs five checks through `.github/workflows/ci.yml`: **Source**, **Docs**, **Security**, **Build** and **Accessibility**. They validate the registry and README links, audit dependencies, build and verify the exported site, and check basic accessibility. A red check blocks merge.

Use the [PR template](.github/PULL_REQUEST_TEMPLATE.md) and read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request. Branch names should be short and descriptive. One idea per PR. Do not push directly to `main`.

The **Protect main** ruleset keeps those five checks as the gate. It does not require a separate approver, so you can merge your own pull request once CI is green. It still blocks direct pushes, deletion and force pushes. It has no bypass actors.

## Folder map

| Path | Purpose |
| --- | --- |
| `themes/` | Master folder. Every live theme lives here. [Guide](themes/README.md) |
| `themes/classic/` | Classic page source. Sitemap lives here. [Guide](themes/classic/README.md) |
| `themes/city-fold/` | City fold page and faculty photos. [Guide](themes/city-fold/README.md) |
| `themes/professional/` | Professional overview, detailed sub-pages, CSS, fonts and portraits. [Guide](themes/professional/README.md) |
| `themes/_template/` | Copy this to start a new theme. Ignored by the build. [Guide](themes/_template/README.md) |
| `app/(classic)/` | React route for `/`. Layout imports the classic CSS. |
| `app/(city)/next/` | React route for `/next/`. |
| `app/(professional)/professional/` | React routes for `/professional/` and its detail pages. Layout imports its CSS. |
| `components/classic/` | Hand-written React components for the classic page. |
| `components/city/` | React shell for the city fold page. |
| `components/professional/` | React route component for the professional page. |
| `components/useThemeScripts.ts` | Runs the source theme scripts after React renders. |
| `generated/` | Scripts and styles extracted from `themes/`. Do not edit by hand. |
| `tools/generate-pages.mjs` | Extracts theme scripts, styles and metadata into `generated/`. |
| `public/` | Theme assets copied at build time. Do not edit by hand. |
| `site.config.mjs` | Theme registry and navigation. Connect new pages here. |
| `build.mjs` | Copies assets, generates pages, runs Next.js and publishes `dist/`. |
| `vercel.json` | Deploy settings, redirects and cache headers. |
| `serve.mjs` | Local preview server. |
| `.github/` | CI workflow and PR template. |
| `CONTRIBUTING.md` | Branch, PR, review and content rules. |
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

5. Add `components/my-theme/MyThemePage.tsx` with real React components. Use `useThemeScripts` if the original page has scripts. Add a route `app/my-theme/page.tsx` that renders it, plus a layout that imports your CSS.
6. Build and check `dist/my-theme/index.html`. The generator creates `generated/my-theme.ts` for any scripts, styles and metadata your HTML still needs.

The build fails on purpose if a folder under `themes/` is not registered. Folders whose names start with `_` are ignored.

The Classic theme uses `type: "files"` because it copies a fixed list. If you add a new CSS or JS file there, add its name to the `files` array in `site.config.mjs`. Add new folders to `dirs`.

Full contributor notes are in [`themes/README.md`](themes/README.md).

## Build and deploy

![Build pipeline](docs/assets/build-flow.svg)

`npm run build` runs `build.mjs`:

1. It copies assets from every registered theme into `public/`. Classic assets go to the root, city fold assets go to `public/next/`.
2. It runs `tools/generate-pages.mjs`, which extracts each theme's scripts, styles and metadata into `generated/`. The React components in `components/` do the actual rendering.
3. It runs `next build`, producing a static export in `out/`.
4. It copies `out/` to `dist/` and reports the total size.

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

