<p align="center">
  <img src="../themes/professional/media/acm-logo-200.png" width="56" height="56" alt="ACM logo">
</p>

<h1 align="center">Docs and design assets</h1>

<p align="center">Diagrams, badges, icons and the design history behind the site.</p>

![Build pipeline](assets/build-flow.svg)

## Folders

| Folder | Purpose | Guide |
| --- | --- | --- |
| `assets/` | SVG diagrams used in READMEs. | [README](assets/README.md) |
| `badges/` | Small tech and license badges. | [README](badges/README.md) |
| `icons/` | Small section icons for headings. | [README](icons/README.md) |
| `superpowers/` | Design specs and implementation plans. | [README](superpowers/README.md) |

## How docs are used

Every folder that matters has its own README. The root README is the entry point, then each theme and archive folder explains its own work. These SVGs are embedded with Markdown image links, so they render directly on GitHub.

When you add a diagram, keep the text short, use the same blue and cream palette, and place the SVG in `assets/`. Link it from the README that needs it. A diagram should explain something words alone make hard to see: a folder map, a build flow or a sequence of steps.

Plans and specs belong in `superpowers/`. They record decisions, not current truth. If a spec disagrees with the code, the code wins and the spec should be updated or marked old.
