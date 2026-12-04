# Implementation Plan — ACM RBU two-world overhaul

**Source spec.** [docs/superpowers/specs/2026-11-01-acm-rbu-two-worlds-overhaul-design.md](docs/superpowers/specs/2026-11-01-acm-rbu-two-worlds-overhaul-design.md)

**Status.** Ready to execute once you approve it. Not yet reviewed by you.

**Big picture.** Build a new two-page project, `aw/`, next to the existing static build. Two React apps, one per world, each with one R3F hero and one composed 2D world below it, one shared content layer, one nav between them. Real shader work on both heroes, real scroll choreography on both 2D worlds, real Lenis + GSAP ScrollTrigger + power4.out on the 2D side. No invented copy anywhere.

**Scope of this plan.** The plan covers scaffolding the project and building both pages through to a working, verifiable state. It does not cover publishing, domain changes, or migrating the existing static build — those are separate decisions.

---

## 1. Decisions locked by the spec

These are fixed by the approved spec and the answers you gave. I will not re-open them in the build:

- Two separate apps, not one scroll-driven app.
- Cube page: keep the chapter mark as the hero subject, make it glorious.
- Network page: a device / control-room world, not a darker constellation, not paper.
- No generic floating cubes, spheres, or neon grids.
- No monolithic code. Scene and Overlay split per world.
- No placeholder copy. Every line of text comes from the real chapter content.
- Two pages styled completely differently, each with its own motion language.
- WebGL failover and reduced-motion respected on both pages.

Open implementation questions the spec leaves for the build (I will decide against the scene and call them out when they matter):

- The exact interactive moment in the network hero and how it maps to the chapter.
- The exact 2D machine grammar for the network world (console / instrument panel / live read / blend).
- The exact number of scroll-linked beats between hero and 2D world on each page.

---

## 2. Execution order

The order matters: the content layer first (both pages depend on it), then the cube page (the constrained one, so it sets the shared primitives), then the network page (the freer one, so it can borrow and diverge), then the nav/switch and verification.

### Step 1 — Foundation and content layer

**Goal.** A project that builds, two empty page shells that can each mount a canvas and a DOM overlay later, and one source of truth for all chapter copy.

**Work.**

1. Create `aw/` with its own `package.json`, `vite.config.js`, `tailwind.config.js`, `postcss.config.js`, and two HTML shells (`index.html` for cube, `net.html` for network).
2. Install the real dependencies for the brief: React, React Three Fiber, `@react-three/drei`, GSAP, Lenis, Tailwind and its Vite plugin. Verify the install with a clean `npm ls` / `pnpm ls` and a first build that produces two empty pages.
3. Write `src/shared/content.js` as the single source of truth for:
   - The chapter identity and both headlines (cube headline and network headline).
   - The record: six figures with their labels and one-line provenance.
   - The programme: five lines and the open slot.
   - The events: the last five, with dates, titles, one-line body, and their photos where the chapter has them.
   - The crew: faculty coordinators and the student crew note.
   - The address and the social links.
   - Any meta that both pages share (canonical, OG, descriptions per world).
4. Make both page shells read from that content layer so the two pages can never drift in copy.

**Definition of done.** `pnpm build` / `vite build` succeeds, both shells render empty pages with the right `<html>` language and meta per world, and `content.js` is the only place the chapter copy lives.

### Step 2 — Cube page: hero

**Goal.** The chapter mark, made glorious, as a real 3D hero. Paper-and-ink world, sculptural motion, pointer-reactive, scroll-driven, lit, with grain.

**Work.**

1. Build `src/cube/Scene.jsx`: an R3F canvas that holds the mark as a single lit SDF object rendered through a custom fragment shader on a full-screen quad, across its three forms (stacked plates, cube frame, chevron).
2. Implement the light as a real direction on the surface whose position is tied to the page and to the pointer — so the mark has weight and skin, not a flat neon glow.
3. Implement the pointer-reactive distortion of the sample coordinate, localised around the cursor, so the mark swells and settles under the pointer the way a real surface would.
4. Implement the paper ground and the paper tooth so the object sits in air over something that reads as paper, not as a website background.
5. Implement the slow cycle between the three forms, pushed on by scroll, so the mark is the one thing that moves through a real idea rather than spinning for motion's sake.
6. Wire ScrollTrigger so scroll position feeds the cycle and the light where it improves the piece.
7. Add WebGL failover and reduced-motion behaviour: if the canvas cannot start, the page is still a complete cube page; if motion is reduced, the hero settles to a composed still.

**Definition of done.** The cube hero renders a recognisable chapter mark with real light and real pointer reaction, the cycle responds to scroll, and the page is still a complete chapter page if WebGL is unavailable or motion is reduced.

### Step 3 — Cube page: 2D world below the hero

**Goal.** The chapter's programme, record, events, crew, and address, composed in paper-and-ink grammar, with a real scroll choreography that belongs to this world.

**Work.**

1. Build `src/cube/Overlay.jsx`: the nav, the hero caption, the record, the programme, the roll, the events, the crew, the join block, the footer — all reading from `content.js`.
2. Implement one split headline on the hero, revealed word by word with power4.out easing through GSAP ScrollTrigger, not a CSS transition.
3. Implement section reveals staggered within each section, with each section getting its own gesture rather than the same fade-and-slide everywhere.
4. Implement the record as six figures that count up in place when they arrive.
5. Give the programme lines, the event spreads, the crew block, and the closer their own layout and motion, so the page below the hero reads as its own composition.
6. Add Lenis smooth scroll and wire scroll position back into the hero where it improves the piece.
7. Verify against the existing chapter content: every number, date, title, and line matches `content.js`.

**Definition of done.** The cube page scrolls as a composed piece, the headline reveals word by word with power4.out, the six figures count up, and each section feels like its own thing rather than a template — all with real chapter copy.

### Step 4 — Network page: hero (full 3D, same awe bar as the cube hero)

**Goal.** The network hero is a real 3D world built to the same awe bar as the cube hero — same tier, different language. A device / control-room scene, not a darker constellation and not a 2D page dressed as a machine.

**Work.**

1. Build `src/network/Scene.jsx` as a full R3F scene with its own camera, lights, and composition — not a looped backdrop. The network hero is a world the reader looks into, with a control surface and depth behind it.
2. Make the materiality metal / screen / light / glass / trace, and the scene read as a machine, not as paper, ink, or breath.
3. Make the motion language staccato, signal-driven, lamp-on / lamp-off, things that pulse and settle on a bus — not slow sculptural light, so the network page feels like a different place from the cube page even before the 2D world below it.
4. Implement the machine as something with moving parts and a live state, so the page feels alive in every corner, not as a hero that sits still until you scroll.
5. Implement a real interactive moment so the hero is not a loop: something the reader can press or move or trigger, and the machine responds in a way that belongs to the chapter.
6. Wire ScrollTrigger so scroll position feeds the machine — a signal, a readout, an instrument, or a change in the room — where it improves the piece.
7. Add WebGL failover and reduced-motion behaviour: if the canvas cannot start, the page is still a complete network page; if motion is reduced, the hero settles to a composed still of the machine.

**Definition of done.** The network hero is a real 3D machine world at the same awe tier as the cube hero — different material, different motion language, different camera — with a real interactive moment, and a reader who sees only this page would describe a different website from the cube page.

### Step 5 — Network page: 2D world below the hero

**Goal.** The same chapter content, composed in the machine / dark-room grammar of its own world, with its own scroll choreography and its own reveal language.

**Work.**

1. Build `src/network/Overlay.jsx`: the nav, the hero caption, the record, the programme, the roll, the events, the crew, the join block, the footer — reading from the same `content.js`.
2. Dress the record, programme, events, crew, and address as a console / instrument panel / live read, or a blend, chosen so it is unmistakably not paper.
3. Give the network 2D world its own reveal language and its own ways of making a number, a date, a line, and a photo feel like they belong to a control room.
4. Give the network page its own scroll choreography, separate from the cube page's, so the two pages really are two places.
5. Create a sense that the machine below the hero is the same machine the hero shows, so the page is coherent as a room, not as a hero plus a generic page below it.
6. Verify against `content.js`: every number, date, title, and line matches.

**Definition of done.** The network page scrolls as its own composed piece in a machine grammar, with real chapter copy, and a reader would describe it as a different website from the cube page.

### Step 6 — Nav / switch and verification

**Goal.** One nav that switches between the two worlds, and a verified build where both pages work and neither is generic.

**Work.**

1. Put the world-switch in the nav on both pages, so a reader can move between them. The switch is the door between two rooms, not a theme toggle.
2. Verify the build: both pages build cleanly, both render, both have real WebGL heroes with failover, both have real 2D worlds with real scroll choreography, both carry the real chapter content.
3. Verify behaviour: no console errors on either page, no horizontal overflow at desktop and mobile widths, keyboard reachable controls with real focus styles, reduced-motion paths grounded.
4. Verify the two-world claim: a reader who saw only one page would not guess the other exists.

**Definition of done.** Both pages build, render, and behave; the switch moves between them; and the two-world claim holds.

---

## 3. How I will build

- One change at a time, verified after each step that matters. I will not batch the whole project then debug.
- Each step ends with a real check, not a claim: a clean build where relevant, a rendered page where relevant, and a behavioural check where the step changed behaviour.
- If a step reveals that the scene needs to change the spec's open questions (the interactive moment, the machine grammar, the number of scroll beats), I will stop and ask rather than assume.
- If the work grows in a way that changes the scope (for example, the machine hero needs a subsystem the spec did not name), I will say so before continuing.

---

## 4. Risks and mitigations

- **Two WebGL shaders, two scenes, real time budget.** Mitigation: build the cube hero first and let it set the shared shader primitives, then the network hero borrows and diverges. If a scene is taking too long, I will ship the scene that lands and come back to the other, rather than hold both unfinished.
- **Two pages can drift into each other's grammar.** Mitigation: the content layer and the per-world token sets make drift a real failure I can check for, and the verification step checks the two-world claim explicitly.
- **The network machine grammar is vague in the spec.** Mitigation: I will pick a concrete machine grammar in implementation, show it to you early, and revise before I commit to the whole page.

---

## 5. What is not in this plan

- Publishing or domain changes.
- Migrating or removing the existing static build.
- Inventing chapter content or adding features the spec does not name.
- A cubeshow device on the cube page, unless you ask for it — that is left as an open implementation question, not committed here.

---

## 6. Approval

Approval of this plan means: build the project as described, in this order, with these definitions of done, and stop to ask when an open implementation question needs a decision.

If you want to change the scope before I start — the deploy shape, whether the network machine grammar is console vs instrument panel vs live read, whether the cube page gets a cubeshow device — say so now and I will revise the plan before I touch a file.
