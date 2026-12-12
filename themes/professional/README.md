<p align="center">
  <img src="../classic/media/acm-logo-200.png" width="72" height="72" alt="ACM logo">
</p>

<h1 align="center">Professional theme</h1>

<p align="center">The straightforward ACM page, served at <code>/professional/</code>.</p>

![Professional palette](../../docs/assets/professional-palette.svg)

## What this theme does

This is the formal, institutional reading of the chapter. It uses solid ACM blue, white and black, with hairline rules instead of shadows and no gradients anywhere. Blue is an accent rather than a background: the hero is white, the chapter fact card is blue, the record band is a light neutral, and the closing call to action is the one blue band. The record figures are blue on that light band. No decorative rules or chevrons sit above headings, and only accordions keep hairline dividers. The type is Archivo for headings and Inter for body text, both self hosted in `fonts/`.

`index.html` is the overview page. It opens with the hero and a quiet chapter fact sheet, then a three-part mission band, the record, six domain tiles with icons, the five programme lines, the three latest events as cards, a crew preview, three short questions and a contact band. The header links go straight to the detail pages, not to anchors on this page. The Classic, City fold and Professional control is a segmented toggle with a solid blue active option on every page, so the three styles read as one switch rather than three unrelated links. Hovering or focusing an event card slides its description up from the bottom; touch screens show the note directly. Each overview block also links to a detailed page in `pages/`.

The detail pages carry the weight: full mission and timeline, a domain map and formats, the 2025-26 event reports with speakers and participation, team structures and earlier leadership, and membership steps with contact routes. All of it comes from the chapter's reports and its own site content.

The page is a single column of clear sections:

| Page | URL | What it carries |
| --- | --- | --- |
| `index.html` | `/professional/` | Overview: about, record, domains, three events, crew and contact |
| `pages/about.html` | `/professional/about/` | Mission, full about text, pillars, record and seven questions |
| `pages/domains.html` | `/professional/domains/` | Six domains with icons and the five programme lines |
| `pages/events.html` | `/professional/events/` | Three latest cards and full reports from the chapter PDFs |
| `pages/team.html` | `/professional/team/` | 23 members with roles, portraits and LinkedIn profiles |
| `pages/contact.html` | `/professional/contact/` | Every contact channel and the joining questions |

The event reports, installation roles and office bearer list come from the PDFs in `resources/` at the repo root. Portraits come from the chapter's shared image folder and are resized to WebP. Where no portrait exists, the member shows initials. Profile links use one inline LinkedIn icon from a single SVG symbol, each with the member's name in its accessible label. Only the posts we have from the installation report and the chapter leads are shown; no roles are invented and no profile data is scraped.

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
| `acm-mark-white.png` | Transparent white chevron for the dark footer. |
| `og-card.png` | Social preview card, also used by the route metadata. |
| `media/` | WebP event thumbnails at 320w and 640w, cropped to the display ratio. |
| `pages/` | Detailed sub-pages, one HTML file per section. |
| `people/` | WebP portraits of chapter members. Missing portraits fall back to initials. |

## Production details

The route layout in `app/(professional)/professional/layout.tsx` publishes a canonical URL, Open Graph and Twitter cards pointing at `og-card.png`, a theme colour, and JSON-LD organisation data built from the same verified facts as the page. External links use `noopener noreferrer`. Lists keep their semantics with `role="list"`. On small screens the masthead collapses to one compact brand row and a single section strip, so the hero starts near the top of the viewport. The hero reveal only moves the content, so text is readable while it runs. Tables use a single rule under the header and light rules between rows, with no zebra fill. Scrollbars use the same neutral ramp as the page. Hover effects exist only on devices with a real pointer; touch gets visible pressed states. Glass is used only where a surface truly overlays something: the sticky homepage header, the chapter fact panel floating over the hero photo, and the caption panels on the overview event cards. Each falls back to a near-solid fill without backdrop support, and the style toggle keeps an opaque track so its labels hold contrast over photos. Print styles strip the navigation and keep the ink readable on paper.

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
