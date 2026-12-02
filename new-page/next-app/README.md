# unfold

A Next.js pop-up book of an insane city. Open the cover and four spreads fold out
from one spine — harbour, river, skyline, estuary — each drawn as hand-inked paper
with its own little boat on the water. Then scroll: the book opens for you and the
paper boat sails out of the last spread and down the page, leading you through the
ACM RBU Student Chapter site.

The page is the chapter's own record: the numbers, the programme lines, recent
events, the crew, and a way to get in touch. The book is the way in.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

- **Open / close** the book: tap the cover, press Enter or Space, or double-click.
  Esc, or the left arrow on the first spread, closes it.
- **Turn spreads:** the side arrows, the left / right arrow keys, or drag sideways.
- **Sail out:** scroll down past the hero. The book opens itself and the paper boat
  leaves the spread, getting bigger as it comes toward you while the page scrolls
  on to the record below.

## The spreads

| Spread | Mood | What's folded onto it |
|--------|------|-----------------------|
| The harbour | where the river meets the sea | a bridge, cranes, gulls and boats at the quay |
| The river | the boat's own channel | quays, a bridge, trees and boats upstream |
| The skyline | towers on the far bank | towers, cranes and a crossing |
| The estuary | where the boat leaves the book | open water and the boat heading out |

Every surface starts as ink line art and washes with colour as its spread comes to
the front, so the spread you're looking at is coloured and the rest stay sketches.

## How the folds work

The book is a real pop-up mechanism, worked out in code. There are three folds.

**1. The pages fan out from one spine.**
Every page is hinged on the same vertical spine, like a carousel book. Two
neighbouring pages make one spread: they're its left and right walls. Opening the
book means spreading the pages round the spine.

```
        top view                     the spread in front gets 90°,
                                      the others share what's left
        page  page
          \   |   /                       \  |  /
           \  |  /                         \ | /    ← folded stacks
            \ | /                     ------ + ------
   page ---- spine ---- page                 |
                                             |  ← open spread (90°)
```

The spread you're looking at always opens to a right angle. The rest of the half
circle is shared out between the other spreads, with the nearest getting the most
room, so far-off spreads fold flat into stacks on either side. Turning to the next
spread just moves which one gets the 90°, and every page slides smoothly to its new
angle (`pageAngles` in `lib/fold.ts`).

**2. The floor is a square folded on its diagonal.**
Take a square of paper and crease it corner to corner. Glue one half to the bottom
of the left wall and the other half to the bottom of the right wall, with the
crease starting at the spine.

- When the walls are 90° apart, the square lies flat: that's the floor.
- As the walls close, the two halves get pushed together and the crease rises like a
  tent.
- When the book is shut, the floor stands straight up between the pages, out of
  the way.

So the floor folds itself away. Nothing has to be animated by hand: the crease's
tip is simply the point that stays the right distance from both walls
(`floorApex` in `lib/fold.ts`). With the walls θ apart and pages of width L, it sits
`L / cos(θ/2)` out from the spine and
`√(2L² − (L / cos(θ/2))²)` up. At θ = 90° that height is 0 (flat), and at θ = 0
it's L (standing up).

**3. The pop-ups are flat cut-outs.**
Bridges, boats, buildings and cranes are flat paper cards standing on the floor,
like the tabs in a pop-up book. They're drawn in isometric so they look solid from
the camera's angle. A card stands up only once its spread has opened fully, and
lies flat again as soon as the spread starts to fold.

## How it's built

Next.js (App Router), React Three Fiber, drei and three.js. The handwriting font
is Caveat (`@fontsource/caveat`). There are no image assets: every drawing is
generated in code when the page loads. `next.config.ts` sets `output: "export"`.

| File | What it does |
|------|--------------|
| `app/page.tsx` | The chapter sections the boat sails past: hero, record, work, events, crew, join. |
| `app/layout.tsx` | Page metadata, fonts and the document shell. |
| `app/globals.css` | The paper-and-ink page styling and responsive layout. |
| `components/Experience.tsx` | Canvas, controls (arrows, keys, drag), scroll-driven journey and captions. |
| `components/Book.tsx` | The 3D scene: hinged pages, folding floors, pop-ups, the sailing paper boat and camera. |
| `components/Hand.tsx` | Hand-drawn UI marks — the arrows and underlines. |
| `lib/fold.ts` | The fold maths: page angles, the floor's crease, focus and camera angles. |
| `lib/sketch.ts` | A small hand-drawn 2D renderer (wobbly ink lines, watercolour fills, hatching, paper cut-outs) and `bake()`, which turns a drawing into a texture. |
| `lib/iso.ts` | Isometric drawing helpers for the pop-up cards. |
| `lib/rooms.ts` | The drawings for all four city spreads, their pop-ups, the covers and the paper boat. |
| `lib/style.ts` | Colour helpers for the soft wash. |
| `lib/paperMaterial.ts` | Shader: paper grain, the colour reveal, soft light and pen hatching on shaded faces. |
| `lib/textures.ts` | Bakes every surface once the font has loaded. |
| `lib/store.ts` | Animation state shared between the controls and the 3D scene, including the boat's `journey`. |

## Static export

```bash
npm run build
```

The build writes a plain static site to `out/` (`output: "export"` and
`images.unoptimized: true` in `next.config.ts`). Serve that folder on any static
host — there's no Node server or image optimizer to run.

## Credits and license

The fold mechanism and the paper shader come from
[Dksie09/unfold](https://github.com/Dksie09/unfold) (MIT). See [LICENSE](LICENSE).
