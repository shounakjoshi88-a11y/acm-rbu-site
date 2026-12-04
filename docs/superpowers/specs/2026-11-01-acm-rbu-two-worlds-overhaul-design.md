# ACM RBU Student Chapter — two-world overhaul

**Status.** Draft spec for approval. Not yet reviewed by the user.

**Goal.** Rebuild the ACM RBU Student Chapter site as two separate React apps that each feel like their own place. Same chapter, same real content (the copy, the numbers, the events, the crew, the address), but two completely different worlds:

- `/cube` — the chapter mark, made glorious. Paper-and-ink identity carried into a real 3D hero.
- `/network` — a device / control-room world. Engineered, alive, dark, a machine aesthetic. Not the same chapter drawn darker; a different room entirely.

The current repo already has the content and the mark. This spec is about *presentation* at a tier where both pages can sit beside work that wins attention.

## One-line summary

Two single-page apps, each with one real 3D hero and one composed 2D world below it, sharing one content layer and a single nav that switches between them. The cube page is the chapter's mark reborn as a lit sculpture; the network page is the chapter as a live control room.

## What "awe" means here

- The first thing you see is the subject, used as the hero — not a decorative backdrop. On `/cube` that is the chapter mark rendered as a real object; on `/network` it is the machine that runs the chapter.
- Each world has one dominant motion language. The cube page is slow, physical, sculptural, light-moving-across-a-body. The network page is staccato, signal-driven, instrument-driven, bus-and-lamp.
- The 2D world below each hero is not the same generic staggered reveal applied twice. Each page composes its own scroll choreography that belongs to its own world.
- The two pages are visually unmistakably different. A reader who saw only one would not guess the other exists.

## Audience and constraints

- Audience: prospective student members, the crew, faculty, and anyone sent a link to the chapter. The site is a showcase for the members, so it should feel like something they would be proud to send.
- Hard constraints from the brief: no generic floating cubes, spheres, or neon grids; no monolithic code; no generic placeholder copy; the two pages must be styles completely differently; the 2D layer must be a real 2D world, not one CSS theme applied to both; the whole thing should look like an awe-inspiring award site.
- Real content only. All headline text, numbers, programme lines, and event entries come from the existing chapter sources. No invented copy.

## Stack

- React 18 with React 19 JSX transform
- Vite for the build
- React Three Fiber + `@react-three/drei` for the two 3D scenes
- Tailwind CSS for the 2D overlay, configured per-world where the two worlds need different tokens
- GSAP core + ScrollTrigger for the 2D scroll choreography and for driving scroll-linked 3D material/camera behaviour where a timeline is the cleaner tool
- Lenis for the smooth scroll
- Two entry points, one for each page, so each page is its own tree and its own canvas. Shared components live in `src/shared/`, world-specific components live in `src/cube/` and `src/network/`.

This is where I change the stack. The existing static build (`build.mjs`, `serve.mjs`, `src/*.{html,css,js}`) stays in place. The new pipeline lives in its own tree next to it, so nothing currently shipping breaks. The final handoff is whichever of the two builds the user wants live.

## Architecture

One repo, two apps:

```
acm-rbu/
  ... existing static build (untouched) ...
  aw/                    ← the new two-world project
    index.html           ← cube page shell (mounted at /cube in dev, / in Vercel)
    net.html            ← network page shell (mounted at /net in dev, /net in Vercel)
    vite.config.js
    tailwind.config.js
    postcss.config.js
    src/
      main.jsx          ← cube app entry
      net-main.jsx      ← network app entry
      shared/
        content.js      ← the chapter content layer
        components/     ← shared 2D primitives used by both worlds
      cube/
        App.jsx
        Scene.jsx       ← the cube 3D hero
        Overlay.jsx     ← the cube 2D world below the hero
        tailwind.css
      network/
        App.jsx
        Scene.jsx       ← the control-room 3D hero
        Overlay.jsx     ← the network 2D world below the hero
        tailwind.css
```

Each page:

1. One R3F `<Canvas>` for the hero, behind or beside the 2D layer depending on the world.
2. One DOM `Overlay` for the world below the hero: sections, typography, the record, the programme, the events, the crew, the join block, the footer, the nav.
3. One `Lenis` instance and one GSAP ScrollTrigger setup per page.

The two pages share:

- `src/shared/content.js` — the chapter's real copy, numbers, events, crew, address, and the Hero section identity for each world. This is the source of truth both Overlay components read from, so the two pages can never drift in content.
- Some shared Drei helpers and shared 2D primitives where they genuinely overlap.

They do **not** share a single CSS token set. Each world has its own `tailwind.css` and its own Tailwind config where the tokens differ, because the brief asks for two pages styled completely differently.

## Hero concept — cube page

Subject: the chapter mark.

The existing mark is a three-stage idea: three stacked plates, turning into a cube frame, turning into the chapter's chevron. That is the sculpture.

The hero renders that mark as a single lit SDF object in a custom fragment shader on a full-screen quad, with:

- A real SDF sculpted form that is recognisably the chapter mark across its three forms, not three spinning generic shapes.
- A light that moves across the surface — not a flat neon glow, not a CSS filter, but a real direction of light whose position is tied to the page and to the pointer, so the object has weight and skin.
- A pointer-reactive distortion of the sample coordinate, localised around the cursor, so the mark swells and settles under the pointer the way a real surface would.
- A real depth and grain. The page gets a paper tooth and the object sits in air over a ground that reads as paper, not as a website background.
- A slow cycle between the three forms, pushed on by scroll, so the mark is the one thing that moves through a real idea rather than spinning for motion's sake.

Type above and beside the hero is the chapter's headline, treated as the hero's caption, not as a second hero.

This is "keep the mark, make it glorious." Same subject, award-tier technique.

## Hero concept — network page

Subject: the chapter as a control room.

The hero renders a device world, not a constellation and not a rotating abstract object. Think a dark room with the machinery of a chapter visible in it: bus lines, signal paths, switches, a live map of where a signal went, instruments that react to the page. Different language from the cube page in every axis:

- Materiality: metal, screen, light, glass, trace — not paper, ink, breath.
- Motion language: staccato, signal-driven, lamp-on/lamp-off, things that pulse and settle on a bus — not slow sculptural light.
- Composition: a room you look into, with a control surface and a depth behind it, not a full-bleed field you read over.

The hero includes a real interactive moment so it is not a loop: something the reader can press or move or trigger, and the machine responds. The form of that moment is decided in implementation against the scene, but the principle is firm: the network hero is a machine you can talk to, and the machine's response is part of the page.

## 2D world — cube page

The 2D world below the cube hero is the chapter's programme, its record, its events, its crew, its address — composed in the paper-and-ink grammar of the existing site, but elevated and given a real scroll choreography:

- One split headline on the hero, revealed word by word with power4.out easing through GSAP ScrollTrigger, not a CSS transition.
- Sections that arrive as you reach them, staggered within the section, with each section getting its own gesture rather than the same fade-and-slide everywhere.
- The record as six figures, counting up in place when they arrive, not appearing as static text.
- The programme lines, the event spreads, the crew block, and the closer each earning their own layout and motion — so the page below the hero reads as its own composition, not a template.
- Lenis smooth scroll, with the scroll position also feeding back into the hero where it improves the piece.

## 2D world — network page

The 2D world below the network hero is the same chapter content, but composed in the machine / dark-room grammar of its own world:

- The same record, programme, events, crew, and address, but dressed as a console or instrument panel or live read rather than as paper.
- Its own scroll choreography, its own reveal language, its own ways of making a number, a date, a line, and a photo feel like they belong to a control room.
- A sense that the machine below the hero is the same machine the hero shows, so the page is coherent as a room rather than as a hero plus a generic page below it.

## Non-goals

- We do not rebuild the existing static build. It stays.
- We do not force the two pages into one scroll. They are two separate apps with one nav between them.
- We do not invent chapter content. Every line of copy is drawn from the real sources.
- We do not ship generic motion. If a gesture does not belong to its world, it is cut.

## Accessibility and fallbacks

- WebGL failover per page: if a canvas cannot start, the page still reads as a complete chapter page in its world's 2D grammar.
- `prefers-reduced-motion` respected on both pages: the 2D layer reveals synchronously, and the 3D hero settles to a still, composed frame rather than disabling itself into a blank.
- Keyboard reachable controls in both heroes, real labels, real focus styles.

## Verdict criteria before build

- A reader who sees only `/cube` and only `/network` would describe two different websites, not two themes of one site.
- The cube hero reads as the chapter mark, made glorious, not as a generic sculpture.
- The network hero reads as a machine / control room, alive and engineered, not as a darker constellation.
- Both pages carry the real chapter content and nothing invented.
- Both pages feel alive in every corner — hero and 2D world — without becoming noisy.

## Open questions for implementation

These are decided in the build, against the scene, not here:

- The exact interactive moment in the network hero and how it maps to the chapter ("send a signal" becomes something belonging to the machine).
- The exact 2D layout grammar for the network world — console, instrument panel, live read, or a blend — chosen so it is unmistakably not paper.
- The exact number of scroll-linked beats between hero and 2D world on each page, chosen so each page feels composed rather than over-driven.
