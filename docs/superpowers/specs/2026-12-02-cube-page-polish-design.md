# ACM RBU — single-page cube site, polish pass

**Status.** Approved for implementation 2026-12-02.

## Context

The live site is the static build in `src/` (`net.html`/`net.css`/`net.js` → Vercel via `build.mjs`). It ships two worlds: a paper-and-ink cube page and a dark "network" page. The network page reads as a faint particle tunnel rather than the control room its brief promised, and the user wants it removed. The cube page has the chapter mark drawn as a blue ink glyph field that morphs between three forms — three stacked plates, a cube frame, the chapter chevron — but the mark is framed too small to read as a sculpture, and the page below it needs a craft pass.

The `aw/` folder is an abandoned React stub (flat dark plane for a scene, placeholder overlay). It is not part of this work. The user plans to replace the theme later, so `ink.css` is kept as a hook.

## Goal

One page: the chapter's real content, set as a printed programme, with the morphing mark large enough to be the hero. A reader can step the mark through its three forms by hand.

## Non-goals

- No new framework, no `aw/` work, no install.
- No invented copy: every line of record, programme, event, crew and join text stays as it is.
- No second world, theme switch, or theme replacement. This pass prepares the ground for that later theme.
- No bulk rewrites or generated scripts. Targeted, hand-edited source files.

## Design tokens

**Colour.** Paper `#ffffff`, one shade down `#f4f5f7` for the crew room, near-black `#0e1319` for type, grey `#3f4a56` / `#6b7480` for secondary, chapter blue `#2f6df6` with `#1f56d8` / `#123ec9` for rules and links. Blue appears as a rule, a link, a wash and the mark — never as a decorative accent on every card.

**Type.** Archivo for display, Inter for body, Fira Mono for small data labels. Two families doing distinct jobs, with mono used only for data. Display is heavy and tight; body stays under 80 characters per line. No ALL-CAPS eyebrows, no generic numbered markers on content that is not a sequence.

**Layout.** The page uses one measure (`max-width: 1320px`, gutters `clamp(20px, 4.4vw, 56px)`). Sections open with a headline left and standfirst right; the body then spends its invention on its own layout. Hairline rules do the structural work; no card kit, no gradients as decoration.

**Principles.** Spend the boldness on the mark. Everything around it is disciplined, print-like and quiet. Motion answers a reader action or arrives once as a section is reached; it is never a loop for its own sake.

## Architecture

- Remove `src/net.html`, `src/net.css`, `src/net.js`; drop `net.html` from `build.mjs` and the sitemap; add a 308 redirect `/net.html` → `/` in `vercel.json`.
- Remove the world switch from the nav, the network links from the footer and legal line, and dead `.nethero`/`.switch`/`.ico` rules from the stylesheet.
- Keep `ink.css` untouched as the future theme hook.

## Hero interaction

- The glyph-field renderer stays in WebGL2: two passes, three SDF forms, paper tooth, pointer lens.
- Remove the 7-second autoplay form cycle. Three buttons — **01 Plates · 02 Frame · 03 Chevron** — sit under the mark in a `role="group"`; each carries `aria-pressed`, and a polite live caption names the current form. Buttons are native keyboard controls with visible focus and at least 44px hit areas.
- Clicking a form eases the SDF weights to that form in about a second, with a small scale breath as it settles. Time still drives the sheen and the slight rotation; scroll still tilts and scales.
- The stage scale is increased so the mark fills its column instead of sitting as a dot cluster. The headline and mark are re-balanced so they do not overlap on desktop.
- Reduced motion renders a settled pose; the stepper still works, with an instant weight change. No WebGL hides the stepper and shows the poster.

## Page polish

- One type scale across the page: stronger display weight and tighter tracking, clearer hierarchy between heading, note and number.
- Header: slimmer sticky masthead, section links and Join only; scroll-progress rule stays.
- Hero: refined word-by-word headline reveal, dateline and CTA spacing.
- Record: six figures in a stricter editorial grid with larger tabular numerals and a blue hover hairline; count-up stays.
- Programme: each line carries a small mono `P1…P6` datum, with its "last fired" footnote set off by a rule and without `!important` overrides.
- Events: uniform crops, restrained photo treatment with colour returning on hover; alternating spreads stay on desktop and collapse to one column on tablet.
- Crew: three clean entries on the shade-down surface.
- Join: dark closer keeps the pointer light and the address as its largest type.
- Footer: no network references, simplified legal line.

## Verification

- `node build.mjs`, serve locally, Puppeteer screenshots at 1440×900 and phone width, hero and mid-page.
- Check: console errors, in-page anchors, external links, stepper click/keyboard/`aria-pressed`, reduced motion, WebGL fallback, no `net.html` references left in `src/`, `build.mjs`, `vercel.json` or sitemap.
