# Implementation plan — unfold city hero

Execution: hand-written files in `new-page/`. The reference repo is read-only.

1. **Scaffold the page.** Create `new-page/index.html`, `style.css`, `vendor/three.module.min.js` (copied from `../src/vendor`) and the `js/` folder. Keep all chapter copy from `../src/index.html`.
2. **Port the fold maths** from `reference/unfold/lib/fold.ts` into `js/fold.js` (`pageAngles`, `floorApex`, `focusAngle`, `roomOpenness`, `focusOf`, `dirOf`, `smooth`).
3. **Port the paper shader** from `reference/unfold/lib/paperMaterial.ts` into `js/paperMaterial.js`, keeping the ink/wash/grain/hatching logic.
4. **Write the hand-drawn renderer** in `js/sketch.js`: wobbly strokes, sticker/fill, blob, hatch, and `bake()` packing wash + ink + mask into one RGBA canvas texture.
5. **Draw the four city rooms** in `js/city.js`: harbour/bridge, river, skyline, estuary, each with left wall, right wall, floor and isometric pop-ups.
6. **Build the scene** in `js/scene.js`: cover, pages, folding floors, pop-ups, camera and controls, ported from `components/Book.tsx`; then add the scroll journey that carries the boat out of the book.
7. **Style and content.** `style.css` for the fixed canvas, translucent section panels, controls and responsive layout; `index.html` gets the chapter sections and labels.
8. **Verify.** Serve the folder locally, screenshot closed/open/scrolled states at desktop and phone width, compare with the reference, check keyboard/reduced motion/fallback/console.

Budget: no dependency install, no unbounded loops; one screenshot pass per state.
