<p align="center">
  <img src="../classic/media/acm-logo-200.png" width="72" height="72" alt="ACM logo">
</p>

<h1 align="center">Professional theme</h1>

<p align="center">The straightforward ACM page, served at <code>/professional/</code>.</p>

![Professional palette](../../docs/assets/professional-palette.svg)

## What this theme does

This is the formal, institutional reading of the chapter. It uses solid ACM blue, white and black, with hairline rules instead of shadows and no gradients anywhere. Blue is an accent rather than a background: the hero is white, the chapter fact card is blue, and the closing call to action is blue. A small ACM chevron in `acm-chevron.svg` marks each section heading, taken from the chapter's own mark. The type is Archivo for headings and Inter for body text, both self hosted in `fonts/`.

`index.html` is the overview page. It keeps a short about block, the record, six domain tiles with icons, the three latest events as cards and a contact band. The header links go straight to the detail pages, not to anchors on this page. Hovering or focusing an event card slides its description up from the bottom; touch screens show the note directly. Each overview block also links to a detailed page in `pages/`.

The page is a single column of clear sections:

| Page | URL | What it carries |
| --- | --- | --- |
| `index.html` | `/professional/` | Overview: about, record, domains, three events, crew and contact |
| `pages/about.html` | `/professional/about/` | Mission, full about text, pillars, record and seven questions |
| `pages/domains.html` | `/professional/domains/` | Six domains with icons and the five programme lines |
| `pages/events.html` | `/professional/events/` | Three latest cards and full reports from the chapter PDFs |
| `pages/team.html` | `/professional/team/` | 23 members with roles, portraits and LinkedIn profiles |
| `pages/contact.html` | `/professional/contact/` | Every contact channel and the joining questions |

The event reports, installation roles and office bearer list come from the PDFs in `resources/` at the repo root. Portraits come from the chapter's shared image folder and are resized to WebP. Where no portrait exists, the member shows initials. LinkedIn profiles are linked by URL only. No profile data is scraped.

The mission, pillars, FAQ and contact details come from the chapter's own content already used in the city fold theme. Nothing is invented. The FAQ uses native `details` and `summary`, so it works with the keyboard without JavaScript.

Event photos are cropped to the display ratio and served as WebP at 320w and 640w with `srcset`. The browser picks one width instead of downloading a full size JPEG. All five images reserve their space before they load.

There is one quiet load reveal on the hero. Nothing scroll animates, and `prefers-reduced-motion` turns the reveal off.

## Why the markup lives here

`index.html` is the source of truth for this page. `tools/generate-pages.mjs` extracts its body into `generated/professional.ts`, and `components/professional/ProfessionalPage.tsx` renders that body on the `/professional/` route. Editing this file changes both the standalone page and the live route. The route layout imports `site.css` from here.

Faculty portraits come from the city theme assets and are served from `/next/faculty/`. Event photos come from the classic theme assets and are served from `/media/`. The theme folder keeps its own fonts so the page works on its own.

## Files

| File | Job |
| --- | --- |
| `index.html` | All page copy and section structure. |
| `site.css` | Palette, type scale, layout, responsive and print rules. |
| `fonts/` | Self hosted Archivo and Inter latin files. |
| `acm-chevron.svg` | Blue chevron used above every section heading. |
| `acm-mark-white.png` | Transparent white chevron for the dark footer. |
| `og-card.png` | Social preview card, also used by the route metadata. |
| `media/` | WebP event thumbnails at 320w and 640w, cropped to the display ratio. |
| `pages/` | Detailed sub-pages, one HTML file per section. |
| `people/` | WebP portraits of chapter members. Missing portraits fall back to initials. |

## Production details

The route layout in `app/(professional)/professional/layout.tsx` publishes a canonical URL, Open Graph and Twitter cards pointing at `og-card.png`, a theme colour, and JSON-LD organisation data built from the same verified facts as the page. External links use `noopener noreferrer`. Lists keep their semantics with `role="list"`. On small screens the masthead collapses to one compact brand row and a single section strip, so the hero starts near the top of the viewport. The hero reveal only moves the content, so text is readable while it runs. Print styles strip the navigation and keep the ink readable on paper.

## Edit safely

- Change copy in `index.html`. Do not invent names, dates or numbers.
- Change colours only in the custom properties at the top of `site.css`.
- Add a public URL to `../classic/sitemap.xml`.
- Keep the three style links in the header in step with the other two themes.
- Keep every image alt text intact so the accessibility check passes.

## Build

From the repo root:

```bash
npm install
npm run build
npm run verify
npm run a11y
```

Then open `dist/professional/index.html` or run `npm run serve` and visit `/professional/`.
