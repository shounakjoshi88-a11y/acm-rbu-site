<p align="center">
  <img src="src/media/acm-logo-200.png" width="72" height="72" alt="ACM RBU logo">
</p>

<h1 align="center">ACM RBU Student Chapter website</h1>

<p align="center">A one-site, one-build, one-deployment site for the ACM Student Chapter at Ramdeobaba University, Nagpur.</p>

<p align="center">
  <img src="docs/badges/nodejs.svg" height="20" alt="Node.js 22 or newer">
  <img src="docs/badges/nextjs.svg" height="20" alt="Built with Next.js">
  <img src="docs/badges/threejs.svg" height="20" alt="Uses three.js">
  <img src="docs/badges/vercel.svg" height="20" alt="Deploys on Vercel">
  <img src="docs/badges/license-mit.svg" height="20" alt="MIT license">
</p>

<p align="center">
  <img src="new-page/svg%20art/paper-boat.svg" width="420" alt="A hand-drawn cream paper origami boat">
</p>

## What is here

* **Classic page** at `/`. A static, paper and ink page set like a printed programme. It has a morphing paper mark and the chapter's real record, programme, events, crew and join details.
* **City fold page** at `/next/`. A Next.js pop up book of an insane city (harbour, river, skyline, estuary) with a paper boat that sails out on scroll. Lives in `new-page/next-app/`. See its own `README.md` inside that folder.
* **Toggle.** The classic page has a "City fold" switch that opens `/next/`, and the city page has a "Classic page" switch that goes back to `/`.
* **No network page.** The old dark "network" world was removed. `/net.html` and `/net` redirect to `/`. (An unrelated `aw/` experiment is left in the repo but is not part of the built site.)

## <img src="docs/icons/build.svg" width="18" height="18" alt=""> Run it

You need Node.js 22 or newer and npm.

```bash
# inside this folder
npm install
npm install --prefix new-page/next-app
npm run build      # or: node build.mjs
```

Then serve `dist/` with any static server. The site outputs plain HTML, CSS and JavaScript. You do not need a server to run it once built.

To work on the classic page only, run `node build.mjs` and serve `dist/`. To work on the city page only, see `new-page/next-app/README.md`.

## <img src="docs/icons/build.svg" width="18" height="18" alt=""> Build

`node build.mjs` does all of this into one `dist/` folder:

1. Copies the classic page, styles, scripts, media and fonts from `src/` to `dist/`.
2. Builds the Next.js app in `new-page/next-app` (static export) and copies its `out/` to `dist/next/`.
3. Keeps the redirects from `/net.html` and `/net` to `/`.

A `package.json` at the root makes `npm run build` work.

## <img src="docs/icons/deploy.svg" width="18" height="18" alt=""> Deploy (Vercel)

* Build command: `node build.mjs`
* Output directory: `dist`
* Framework: `Other` / `null`
* Install command: `npm install --prefix new-page/next-app`

`vercel.json` already sets build command, output, install command, clean URLs, cache headers and the network redirects.

## <img src="docs/icons/city.svg" width="18" height="18" alt=""> Folder map

| Path | What it holds |
| --- | --- |
| `src/` | The classic page. `index.html`, `site.css`, `scene.js`, `site.js`, `fonts.css`, `ink.css`, `media/`, `vendor/`. |
| `build.mjs` | The single build script. Copies `src/`, then builds and copies `new-page/next-app`. |
| `serve.mjs` | A tiny local static server for `dist/`. `node serve.mjs 4174`. |
| `vercel.json` | Vercel settings, redirects and cache headers. |
| `new-page/next-app/` | The Next.js city-fold page. Full guide in its own `README.md`. |
| `new-page/svg art/paper-boat.svg` | The hand-drawn paper boat art. |
| `new-page/next-app/SHARED_NOTES.md` | Shared notes for everyone working on the city page. Append, do not rewrite. |
| `docs/superpowers/` | Design notes and implementation plans. |
| `compare photo/` | Local reference images. Not part of the build. |
| `research/` | Notes and scraped source material. Not part of the build. |
| `aw/` | An old separate experiment. Not built or shipped. |

## <img src="docs/icons/content.svg" width="18" height="18" alt=""> The real content

Do not invent copy. Names, numbers, dates, events, roles and FAQs come from the chapter itself, including the official site at acm-official-website-plum.vercel.app. Real chapter details such as `info@rbustudentchapter.acm.org`, `+91 8668253437`, Instagram `@acm_rbu`, LinkedIn and Discord are used as published.

Key facts used across the site:

* Chapter: ACM RBU Student Chapter, Association for Computing Machinery, Ramdeobaba University, Nagpur.
* Established 18 October 2018. Session 2026-27.
* Faculty coordinators: Dr. Devishree Naidu and Prof. Dhanashree Junghare. Eighteen student members.
* Address: Ramdeobaba University, Nagpur.
* Ask about the current roster or an event before changing it.

## <img src="docs/icons/team.svg" width="18" height="18" alt=""> Working in this repo

* Keep the structure, naming and style of the surrounding code.
* Confirm scope before a large refactor or deleting anything. Treat unfamiliar files as someone else's work.
* Prefer small, hand-written changes over generated bulk edits. No invented copy.
* Do not commit `node_modules`, `dist`, `out`, `.next`, screenshots or secrets. `.gitignore` covers the common cases.
* Installing untrusted third-party code or running risky commands should happen in a sandbox on this machine. The team notes in `new-page/next-app/SHARED_NOTES.md` say more.

## <img src="docs/icons/city.svg" width="18" height="18" alt=""> The city page, in one paragraph

The city page is a Next.js app. The fold mechanism and paper shader are ported from Dksie09/unfold (MIT, see `new-page/next-app/LICENSE`). Four spreads are drawn in code with a small hand-drawn renderer, no image assets. A paper boat on the cover is drawn with the same renderer. Scrolling sets a `journey` value that lifts the boat out of the book and carries it through the chapter sections. Everything is a static export.

## Credits

The folding book mechanism and paper shader come from Dksie09/unfold (MIT). The chapter words, roster, events and FAQs come from ACM RBU and its official site. The paper boat, the city art and this repo's build are for the ACM RBU Student Chapter.
