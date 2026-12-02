# Unfold city — the new page's hero and scroll journey

**Status.** Approved 2026-12-02.

## Context

The user wants the next full page to open with the exact folding animation from
`Dksie09/unfold` (cloned at `new-page/reference/unfold`), but with the four
journal rooms replaced by an "insane city": a sea bridge, a river and boats.
The paper boat drawn in `new-page/svg art/paper-boat.svg` is the vessel. On
scroll it leaves the book and carries the reader through the sections below,
with the canvas fixed behind them.

## Decision

Port the fold mechanism and paper shader from the React/Next.js reference into
a standalone WebGL page using the three.js module already vendored in the
project. Do not install or ship the reference app's dependencies; the cloned
repo stays under `reference/` and is never deployed.

## The mechanism being recreated

From `reference/unfold`:

- `pageAngles(f, open)`: pages fan around one spine; the focused room opens to
  90° while the others fold into stacks, with falloff by distance.
- `floorApex(a, b)`: a square floor creased corner to corner; flat at 90°,
  rising like a tent as the walls close, standing upright when shut.
- Pop-up cards: flat cut-outs that stand only when a room is fully open and
  lie down as it folds.
- Camera: front view of the closed cover, moving into the focused room as the
  book opens; orthographic, with framing that widens for the folded stacks.
- Paper material: ink line art on paper, a watercolour wash multiplied in as
  a room comes forward, paper grain/fibres, pen hatching on faces turned from
  the light.

## The city

Four physical rooms, in the order the reader pages through them:

1. **The harbour** — sea, a long bridge, gulls, boats on the water.
2. **The river** — the boat's own channel, with quays and moored craft.
3. **The skyline** — dense towers, windows, cranes, an elevated road.
4. **The estuary** — where the river opens into the sea and the boat leaves.

Every surface is generated in a 2D canvas at load: wobbly ink strokes, soft
washes and cut-out masks, baked into RGBA textures (rgb = wash, a = mask/ink),
the same packing as the reference.

## The journey

- The cover carries the paper boat. Click, Enter or double-click opens the
  book; arrow keys, the on-screen arrows and sideways drag page through rooms.
- Once the book is open, scroll takes over. A scroll-linked `journey` value
  moves the boat out of the book and along a river path toward the camera,
  while the camera follows it.
- The canvas is fixed behind the page. The chapter sections below (record,
  what we run, events, crew, join) scroll over it on translucent cream panels,
  each tied to a point on the boat's route. The boat is the thread through all
  of them.
- Scrolling back returns the boat upstream and closes the book at the top.

## Files

```
new-page/
  index.html          page shell, sections, controls
  style.css           paper styling, fixed canvas, section panels
  vendor/three.module.min.js   copied from ../src/vendor
  js/fold.js          ported fold maths
  js/sketch.js        hand-drawn canvas renderer + texture bake
  js/city.js          the four city rooms' drawings
  js/paperMaterial.js ported shader
  js/scene.js         three.js scene, book, controls, scroll journey
```

## Accessibility and fallbacks

- Real buttons with labels for open/close and paging; keyboard parity with the
  reference (Enter/Space open, Esc close, arrows page).
- `prefers-reduced-motion`: the book settles open on a single city spread; the
  boat is still; sections read normally without a moving canvas.
- No WebGL: a still poster of the city and the paper boat, with all content
  intact.
- Focus styles, contrast-checked text over the translucent panels.

## Verification

- Build/serve the standalone page; screenshots at 1440 and phone width for the
  closed cover, an open room, and three scroll positions.
- Compare the fold shapes against the reference demo frames.
- Check controls, keyboard, reduced motion, WebGL fallback, console errors and
  that no reference dependencies leak into the shipped page.
