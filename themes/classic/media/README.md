# Classic media

Local assets for the classic theme. The build copies this folder to `dist/media/`, so files here are available at `/media/<name>`.

| Kind | Files |
| --- | --- |
| Brand | `acm-logo-200.png`, `acm-cover.jpg`, `og-cover.jpg`, `board-poster.jpg` |
| Event photos | `post-*.jpg`, used in the event and record sections |
| Fonts | `fonts/`, self-hosted font files referenced by `fonts.css` |

Add images here when the classic page needs them, then reference them as `media/name.jpg` in `../index.html`. If you add a new top level folder instead of using `media/`, add it to the `dirs` array in `site.config.mjs`.

Do not put new page screenshots or reference images here. Those belong outside the build.
