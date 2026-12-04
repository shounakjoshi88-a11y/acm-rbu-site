# Badges

Small SVG badges used at the top of the root README. They are local files, so no badge service is called when GitHub renders the page.

| File | Meaning |
| --- | --- |
| `nodejs.svg` | Node.js 22 or newer, the only tool needed for the root build. |
| `vercel.svg` | The site deploys on Vercel. |
| `license-mit.svg` | MIT licensed material retained from the original fold engine. |
| `nextjs.svg` | Historical badge for the archived Next.js engine. Not used in the root README. |
| `threejs.svg` | Historical badge for the archived Three.js engine. Not used in the root README. |

## Add a badge

Keep it simple: `118x20` viewBox, a flat fill, one small glyph and one short label. Use hex colours, no external fonts, and match the flat style of the existing files. Link it from a README with `<img src="badges/name.svg" height="20" alt="...">`, adjusting the relative path.

Badges should state something true and useful. Do not add one just to decorate a page.
