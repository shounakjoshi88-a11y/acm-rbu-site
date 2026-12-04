# Badges

Small SVG badges used at the top of the root README. They are local files, so no badge service is called when GitHub renders the page.

| File | Meaning |
| --- | --- |
| `static-html.svg` | The live site is plain static HTML, CSS and JavaScript. Used in the root README. |
| `nodejs.svg` | Node.js 22 or newer, the local build tool only. Used in the root README. |
| `vercel.svg` | The site deploys on Vercel. Used in the root README. |
| `license-mit.svg` | MIT licensed material retained from the original fold engine. Used in the root README. |
| `nextjs.svg` | Historical badge for the archived Next.js engine. Not used in the root README. |
| `threejs.svg` | Historical badge for the archived Three.js engine. Not used in the root README. |

## Add a badge

Keep it simple: `118x20` viewBox, a flat fill, one small glyph and one short label. Use hex colours, no external fonts, and match the flat style of the existing files. Link it from a README with `<img src="badges/name.svg" height="20" alt="...">`, adjusting the relative path.

Badges should state something true and useful. Do not add one just to decorate a page.
