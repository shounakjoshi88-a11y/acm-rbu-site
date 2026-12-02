# new-page

Isolated workspace for the next, full rebuild of the ACM RBU chapter page.

Nothing in here ships yet. The live site is still the static build in `../src/`
(`../build.mjs` → `../dist/`), served at `/` and deployed through `../vercel.json`.
Work in this folder must not change that build until the new page is ready to replace it.

## Ground rules

- Keep the real chapter content: the record, programme lines, events, crew and
  join details in `../src/index.html`. No invented copy.
- This is a fresh start, not the abandoned React stub in `../aw/`. Do not reuse
  or extend `aw/`.
- A different theme is coming later. Keep presentation separate from content so
  the theme can be swapped without touching the chapter's facts.
- No dependencies are chosen yet. Decide the stack when the design is agreed.

## Notes

- The current single-page site and its hand-controlled morphing mark are the
  baseline. The new page should exceed it, not merely restyle it.
- Design intent and decisions go in `../docs/superpowers/` when they are settled.
