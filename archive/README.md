<p align="center">
  <img src="../themes/classic/media/acm-logo-200.png" width="56" height="56" alt="ACM logo">
</p>

<h1 align="center">Archive</h1>

<p align="center">Old work, kept for reference. None of this is built or deployed.</p>

![Repository map](../docs/assets/site-map.svg)

This folder exists so the repo root stays calm and the live themes stay easy to find. Nothing here is registered in `site.config.mjs`, so `npm run build` ignores it completely.

| Folder | Guide | What it is |
| --- | --- | --- |
| `next-app/` | [README](next-app/README.md) | The earlier Next.js and Three.js origami engine. |
| `new-page/` | [README](new-page/README.md) | Early design experiments, reference material and the approved boat art. |

## Why keep it

The archived engine still holds work that is hard to recreate:

- A fold model with page angles, paper shading and a hand-drawn renderer.
- Pop-up cards, journal close-ups and the paper boat drawing.
- The first scoped port of the `Paper_Wilderness_Storybook` scenes.

If a future theme needs a real 3D book again, start here instead of rewriting the fold math. Copy the useful files into a new theme under `themes/`, then register that theme. Do not point the live build back at this folder without a deliberate decision.

## Risk notes

- `next-app/` has its own `package.json` and dependencies. They are not installed by the root build.
- Its paths assume a Next.js app at a `/next` base path. Those assumptions no longer match the current static deploy.
- `new-page/` contains old prototypes and third-party reference material. Treat it as a library of ideas, not as current source.

Live themes belong in [`../themes/`](../themes/README.md). General rules are in the [root README](../README.md).
