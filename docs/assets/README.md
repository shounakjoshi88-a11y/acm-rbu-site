# Diagram assets

SVG diagrams embedded in the READMEs. They are hand-written, use the site's cream and blue palette, and need no build step.

| File | What it explains | Used in |
| --- | --- | --- |
| `site-map.svg` | Repository folder map, live themes, archive and config files. | Root, themes, archive, early workspace. |
| `build-flow.svg` | The six steps from source themes to a Vercel deployment. | Root. |
| `add-theme.svg` | The five steps to add a new theme. | Root, themes, template. |
| `classic-mark.svg` | The two-pass WebGL glyph renderer and the three mark forms. | Classic theme README. |
| `city-fold.svg` | Cover, fold math, five spreads, boat and chapters. | City fold theme README, archive engine README. |

The real ACM logo is not stored here. It lives in `themes/classic/media/acm-logo-200.png` so docs and the classic page share one source.

## Add a diagram

1. Write a plain SVG with a `viewBox` so it scales.
2. Use `Arial` or `Helvetica` for text and keep labels short.
3. Keep the palette: cream `#faf6ec`, ink `#111a2e`, blue `#2457ff`, soft blue `#e2ebfd`, muted `#5d6272`.
4. Validate it as XML before committing.
5. Link it with `![description](assets/name.svg)` from a README in this folder, or with the right relative path from elsewhere.

Diagrams should explain structure or motion, not repeat paragraphs of text.
