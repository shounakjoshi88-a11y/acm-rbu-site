<p align="center">
  <img src="../../themes/classic/media/acm-logo-200.png" width="56" height="56" alt="ACM logo">
</p>

<h1 align="center">Early design workspace</h1>

<p align="center">Isolated experiments from before the theme registry. Not built and not deployed.</p>

![Repository map](../../docs/assets/site-map.svg)

## What lives here

| Path | What it is |
| --- | --- |
| `index.html`, `style.css`, `main.js` | An early static prototype of a rebuilt chapter page. |
| `js/` | Old fold, sketch, paper material and city scene modules. |
| `media/` | Local fonts and the logo used by those prototypes. |
| `svg art/paper-boat.svg` | The approved cream paper boat artwork. |
| `reference/` | Cloned reference projects and local comparison photos. Not committed. |
| `vendor/` | A local copy of Three.js used by the prototype. |

## Why it is archived

These files predate the current `themes/` registry. The root build never reads this folder. It is kept because it contains design attempts and one approved asset that are still useful.

The paper boat SVG is the piece most likely to be reused. It is a cream, textured, hand-drawn boat matched against the chapter's reference photo. If a future theme needs the boat, copy the SVG into that theme's assets rather than redrawing it.

## Ground rules

- Do not treat this folder as current source. Live pages belong in `themes/`.
- Keep the real chapter content: record, programmes, events, crew and join details. No invented copy.
- Do not reuse the old `aw/` experiment in the repo root. It was a separate prototype.
- Design decisions should end up as a spec in `docs/superpowers/` once they are settled.

General rules are in the [root README](../../README.md) and the [archive guide](../README.md).
