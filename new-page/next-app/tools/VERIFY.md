# QA checklist — static export

Run the build in the OpenShell sandbox (never on the host), then serve the export with:

```sh
node tools/serve-out.mjs        # http://127.0.0.1:4181 (optional port arg)
```

Verify against `http://127.0.0.1:4181/` — not the dev server.

## Build output
- [ ] `npm run build` completes with no errors and produces `out/` (static export).
- [ ] `out/index.html`, `_next/` assets, and `fonts/` exist; no server-only files leaked into the export.
- [ ] `tools/serve-out.mjs` serves `/` and a deep path with correct types (HTML, JS, CSS, woff2, png, svg); no 404s in the Network panel.

## Visual / interaction
- [ ] Cover renders: title, city artwork, fonts loaded, no layout shift or clipped text.
- [ ] Book opens on click/Enter and the first spread is readable.
- [ ] Four city rooms page correctly: all four spreads present, distinct, in the right order, no missing/blank art.
- [ ] Scroll journey: boat follows the scroll path and exits cleanly at the end (no stuck or offscreen state).
- [ ] Keyboard/ARIA controls: Tab order is logical, Enter/Space activate controls, focus ring visible, buttons have accessible names, page announces correctly in a screen reader.
- [ ] Screenshots captured at 1440px wide and 390px wide (cover, an open spread, journey end); mobile has no horizontal overflow.
- [ ] Reduced motion (`prefers-reduced-motion: reduce`) gives a static/fade-free experience with no broken state.
- [ ] Fallback path works where JS/Canvas or the enhanced effects are unavailable (content still readable/navigable).

## Cleanup
- [ ] No console errors or warnings in DevTools.
- [ ] No journal/debug leftovers (journal notes, console.log/debugger statements, scratch files) in the export or repo diff.
