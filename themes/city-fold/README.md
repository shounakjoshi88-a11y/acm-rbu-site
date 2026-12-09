<p align="center">
  <img src="../classic/media/acm-logo-200.png" width="64" height="64" alt="ACM logo">
</p>

<h1 align="center">City fold theme</h1>

<p align="center">The animated pop-up storybook, served at <code>/next/</code>.</p>

![City fold journey](../../docs/assets/city-fold.svg)

## One file, on purpose

`index.html` is still the source of truth for the page data, styles and engine script. `components/city/CityPage.tsx` is a React shell with the same ids and classes, and `useThemeScripts` runs the original script so the animation and copy cannot drift apart. A contributor can still open the one HTML file to understand the page.

The script works in stages:

1. A `CFG` data object holds navigation, hero copy, the record, programmes, events, the team roster, FAQs and contact details. This is the only place to change chapter facts on this theme.
2. `render()` builds the document sections from that data. The team rows, FAQ accordion and footer all come from the same object.
3. The book is CSS 3D. `fan()` works out the angle of every page around the spine, and `matrix3d` transforms place the walls and floor of each spread. The cover swings open on click or Enter.
4. Each spread's walls and floor are painted once onto canvases with a small hand-drawn renderer. Pop-up pieces are separate canvas sprites placed in 3D. Nothing is fetched from an image CDN during the story.
5. A scroll and pointer loop advances the focused spread. The paper boat follows the painted river, then lifts out of the book and sails toward the chapter sections below.
6. Small enhancement passes add the team filter chips, FAQ behaviour, the `Ctrl K` jump palette and scroll progress.

## The five spreads

| Spread | Scene |
| --- | --- |
| 1 | 炊烟村落, a smoke village with huts, fields and a windmill |
| 2 | 钢铁蒸汽, a steam city with factories, chimneys, a train and gears |
| 3 | 电子黎明, an electric dawn city with lit windows and a circuit floor |
| 4 | 无限算力, an infinite compute skyline with a node network |
| 5 | 纸舟远行, a dusk bay where the paper boat sails down the river |

The spread art is generated from code, so colours and shapes can be tuned without finding source images. The pop-up sprites animate in place: blades turn, wheels spin, screens flicker and the boat follows its path.

## Controls

- Click the cover, or press Enter, to open the book.
- Left and right arrows, the on-screen arrows, or horizontal swipe move between spreads.
- `Ctrl K` opens the jump palette.
- The header switch moves between **Classic** at `/` and **City fold** at `/next/`.
- On small screens the header collapses into a menu, and the Join button moves into the hero so it does not wrap.

## Assets

- `faculty/` holds the two coordinator photos, downloaded from the RBU faculty site and served locally.
- Student photos use URLs from the chapter blog. If that host is down, the page falls back to initials.

Do not add a third copy of the page. This theme is deliberately self-contained. If you need a new static page, copy `themes/_template` instead.

## Performance and fallback

The renderer uses `dpr: [1, 2]` with antialiasing so the book stays sharp on high density screens. That costs more GPU memory than DPR 1. If a machine struggles, lower the DPR range in the canvas settings inside `index.html`.

This theme expects WebGL. If a browser blocks WebGL entirely, the book area will be empty while the rest of the page still works. There is no static fallback by design, so check the hero on the devices you support.

## Edit safely

- Change words and names in the `CFG` object, not in the generated HTML strings.
- Change scene colours or shapes in the scene drawing code, then rebuild and look at every spread.
- Keep the Classic / City fold switch in the header. It is how readers get back to `/`.
- The build copies the theme's assets into `public/next/`, so new files added here ship automatically. No registry change is needed for assets inside this theme.

Theme registration lives in [`../site.config.mjs`](../../site.config.mjs). General rules are in the [root README](../../README.md).


