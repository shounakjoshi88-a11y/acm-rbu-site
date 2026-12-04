# Section icons

Small line icons used in README headings. They are local SVGs with a single stroke weight, so they stay crisp at any size and need no icon font.

| File | Used for |
| --- | --- |
| `build.svg` | Build and local preview sections. |
| `city.svg` | Theme and scene sections. |
| `content.svg` | Copy and content rules. |
| `deploy.svg` | Vercel deployment. |
| `team.svg` | Contributor and team notes. |

## Add an icon

- Use an `18x18` viewBox and a `1.5` stroke.
- Draw with `stroke="currentColor"` if the SVG will be inlined, or a fixed ink colour if it is embedded as an image.
- Use round caps and joins consistently.
- Keep one idea per icon. Do not make a logo out of a heading icon.

Embed with `<img src="icons/name.svg" width="18" height="18" alt="">`, adjusting the relative path. Decorative icons get an empty `alt` so screen readers skip them.
