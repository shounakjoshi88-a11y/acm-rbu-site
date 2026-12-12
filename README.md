<p align="center">
  <img src="themes/professional/media/acm-logo-200.png" width="88" height="88" alt="ACM logo">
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

## The site

| Route | Source | Guide |
| --- | --- | --- |
| `/` | `themes/professional/` | [README](themes/professional/README.md) |

The Professional theme is the whole site. There is no style switch and no other live theme. The overview is the homepage at `/`; its detail pages live at `/about/`, `/domains/`, `/events/`, `/team/` and `/contact/`. The HTML in `themes/professional/` is the single source of truth, rendered by React from generated modules.

![Professional palette](docs/assets/professional-palette.svg)

It uses solid ACM blue, white and black. Archivo handles headings and Inter handles body text, both self hosted in the theme. One short reveal runs on the hero, and reduced motion turns it off. Event photos are cropped WebP files at two widths with `srcset`. Every route publishes a canonical URL and social cards.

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
| `themes/` | Master folder. The Professional theme lives here. [Guide](themes/README.md) |
| `themes/professional/` | Homepage, detail pages, CSS, fonts, portraits and faculty photos. [Guide](themes/professional/README.md) |
| `themes/_template/` | Copy this to start a new theme. Ignored by the build. [Guide](themes/_template/README.md) |
| `app/(professional)/` | React routes for `/` and the detail pages. Layout imports the theme CSS. |
| `components/professional/` | React route component for the professional page. |
| `generated/` | Scripts and styles extracted from `themes/`. Do not edit by hand. |
| `tools/generate-pages.mjs` | Extracts theme scripts, styles and metadata into `generated/`. |
| `public/` | Theme assets copied at build time. Do not edit by hand. |
| `site.config.mjs` | The single registered page. Connect new pages here. |
| `build.mjs` | Copies assets, generates pages, runs Next.js and publishes `dist/`. |
| `vercel.json` | Deploy settings, redirects and cache headers. |
| `serve.mjs` | Local preview server. |
| `.github/` | CI workflow and PR template. |
| `CONTRIBUTING.md` | Branch, PR, review and content rules. |
| `archive/` | Old engines and design files, not built. [Guide](archive/README.md) |
| `docs/` | Logos, badges, diagrams and design notes. [Guide](docs/README.md) |

## Build and deploy

![Build pipeline](docs/assets/build-flow.svg)

`npm run build` runs `build.mjs`:

1. It copies the Professional theme assets into `public/`.
2. It runs `tools/generate-pages.mjs`, which extracts each theme's scripts, styles and metadata into `generated/`. The React components in `components/` do the actual rendering.
3. It runs `next build`, producing a static export in `out/`.
4. It copies `out/` to `dist/` and reports the total size.

Vercel uses the same script:

- Build command: `node build.mjs`
- Output directory: `dist`
- Framework: Other / `null`
- No install command is required

Every push to `main` builds and deploys automatically.

## Content rules

Do not invent facts. Names, roles, dates, events, questions and answers come from the chapter and its official site. The coordinator photos come from the RBU faculty site. The student photo URLs point at the chapter blog, which has been unreliable, so the page falls back to initials if a photo is missing.

Before changing a number, name or date, check the source with the chapter.

## Credits

The chapter words belong to ACM RBU Student Chapter, Ramdeobaba University, Nagpur. 

