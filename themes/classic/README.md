<p align="center">
  <img src="media/acm-logo-200.png" width="72" height="72" alt="ACM logo">
</p>

<h1 align="center">Classic theme</h1>

<p align="center">The original paper and ink page, served at <code>/</code>.</p>

![Classic ink mark](../../docs/assets/classic-mark.svg)

## What this theme does

The hero is not an image. `scene.js` draws the chapter mark as a field of blue ink glyphs on a WebGL canvas:

1. It ray-marches a small sculpture once per hexagonal cell into an off-screen target. Each cell gets a real surface light and normal.
2. It walks the same cell grid again and stamps one hand-drawn glyph per cell, coloured from that light.
3. Three forms trade places: **Plates**, **Frame** and **Chevron**. The stepper buttons under the mark choose the form. Scroll tilts the sculpture and the pointer nudges it. Nothing moves on a fixed timer.

`site.js` handles the stepper state, the keyboard and pointer input, and the row reveals. Rows get `.is-in` when they enter the viewport. `prefers-reduced-motion` removes the animation. If WebGL is unavailable, the page keeps the poster image and the text, so the story is still readable.

Below the hero, the page is plain semantic HTML: record numbers, programme lines, events, faculty, crew and join details. The copy is the chapter's real record, not invented text.

The page uses the same system as the other themes: solid paper and ink fills, one blue accent, no gradients, no glass, no marquee and almost no hairline rules. Sections separate by space and band colour. The Classic, City fold and Professional control is one segmented toggle with a blue active option. Content is visible on load; the only entrance is the headline words rising once. Hover exists only for fine pointers, touch gets pressed states, and scrollbars use the page's neutral ramp. Event and roll photos are cropped WebP at two widths with `srcset`. Faculty portraits show on the crew section and link to the full team page.

## Files

| File | Job |
| --- | --- |
| `index.html` | All page copy and section structure. |
| `site.css` | Layout, type, colour and responsive rules. |
| `ink.css` | Ink texture, paper grain and glyph styling. |
| `fonts.css` | Self-hosted font faces. |
| `scene.js` | WebGL ink sculpture and the three forms. |
| `site.js` | Stepper, reveals and small interactions. |
| `sitemap.xml` | Public URLs. Add new theme URLs here. |
| `robots.txt` | Crawler rules. |
| `media/` | Logo, cover poster, event photos and fonts. |

## Edit safely

- Change copy in `index.html` and in `components/classic/ClassicPage.tsx` together. The React page is hand written, so both copies must stay in step.
- Change the mark palette in `scene.js` and `ink.css` together so the ink still reads as ink.
- Add a new CSS or JS file: add its name to the `files` array in `site.config.mjs` at the repo root. The build copies only listed files for this theme.
- Add a new asset folder: add it to the `dirs` array in `site.config.mjs`.
- Add a public page: add a `<url>` block here in `sitemap.xml`.

## Build

From the repo root:

```bash
npm install
npm run build
# app/page.tsx renders this theme at dist/index.html
# assets are copied to dist/site.css, dist/media/ and so on
```

`components/classic/ClassicPage.tsx` is a hand-written React version of this page. `useThemeScripts` runs the original `scene.js` and `site.js` after React has rendered, so the WebGL mark behaves the same as it did in the standalone files. Theme registration lives in [`../site.config.mjs`](../../site.config.mjs). General rules are in the [root README](../../README.md).


