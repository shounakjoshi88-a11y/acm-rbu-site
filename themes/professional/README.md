<p align="center">
  <img src="../classic/media/acm-logo-200.png" width="72" height="72" alt="ACM logo">
</p>

<h1 align="center">Professional theme</h1>

<p align="center">The straightforward ACM page, served at <code>/professional/</code>.</p>

![Professional palette](../../docs/assets/professional-palette.svg)

## What this theme does

This is the plain, institutional reading of the chapter. It uses solid ACM blue, white and black, with hairline rules instead of shadows and no gradients anywhere. The type is Archivo for headings and Inter for body text, both self hosted in `fonts/`.

The page is a single column of clear sections:

| Section | Colour | What it carries |
| --- | --- | --- |
| Hero | ACM blue | Chapter name, founding date, join actions and a fact panel |
| Record | Black | Six verified numbers from the chapter file |
| Programmes | White | Five programme lines with their latest outing |
| Events | Light grey | A dated timeline with photos from chapter posts |
| Crew and join | White | Faculty coordinators, student crew note and contact links |
| Footer | Black | Section links, outside links and the legal line |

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

## Production details

The route layout in `app/(professional)/professional/layout.tsx` publishes a canonical URL, Open Graph and Twitter cards pointing at `og-card.png`, a theme colour, and JSON-LD organisation data built from the same verified facts as the page. External links use `noopener noreferrer`. Lists keep their semantics with `role="list"`. The hero reveal only moves the content, so text is readable while it runs. Print styles strip the navigation and keep the ink readable on paper.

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
