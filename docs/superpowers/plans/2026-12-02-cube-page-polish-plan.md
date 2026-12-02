# Implementation plan — cube page polish

Execution: direct, hand-edited changes to the static source. No generator scripts, no dependency installs.

1. **Remove the network world.** Delete `src/net.html`, `src/net.css`, `src/net.js`. Edit `build.mjs` file list, `src/sitemap.xml`, `vercel.json` (308 `/net.html` → `/`). Grep for leftovers.
2. **Rewrite the hero interaction in `src/scene.js`.** Replace autoplay weights with eased, click-driven weights; add a scale breath; expose `setForm`; wire the stepper buttons and live caption; keep reduced-motion and QA handles working; remove `nethero` assumptions.
3. **Add stepper markup to `src/index.html`.** Three buttons in a labelled group plus a polite live caption inside the stage. Remove the world switch, network footer link and network legal phrasing. Add `P1…P6` data labels to the programme cells.
4. **Polish `src/site.css`.** Remove dead world/header/icon rules; refine type scale and spacing; strengthen the record grid; add programme datum styling; refine photo treatment, join band and footer. Add stepper styles, touch sizes, focus states and reduced-motion rules.
5. **Update `src/site.js`.** Drop the obsolete `.nethero` split; keep reveal/counters/parallax/pointer light unchanged otherwise.
6. **Verify.** Build, serve, screenshot desktop and mobile, check console, anchors, keyboard/ARIA, reduced motion and fallback. Fix what the screenshots show.

Budget: bounded files, no unbounded loops; a screenshot pass per breakpoint; no install.
