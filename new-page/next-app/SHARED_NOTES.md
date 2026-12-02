# Shared notes — city-fold port (all agents read & append)

This file is the common place for the port. Read it before editing. Append a short
note when you finish or when you need something from another agent. Never rewrite
someone else's note; add your own line with your task name.

## Goal

Port the static "unfold city" experiment into a proper Next.js app in this folder,
finish the page, then push to `shounakjoshi88-a11y/acm-rbu-site` (`main`).

## Ownership (avoid editing files outside your area)

- `agent-journey`: `components/Book.tsx`, `components/Experience.tsx`
- `agent-shell`: `app/globals.css`, `app/layout.tsx`, `app/page.tsx`, `next.config.ts`
- `agent-lib`: `lib/*` except `lib/rooms.ts`, `lib/store.ts` (already done)
- `agent-docs`: this file, `README.md`, `docs/` in this app
- `agent-qa`: `tools/` in this app, export-serving script, verification notes

## State

- `lib/rooms.ts` now draws the four city spreads and the paper boat; done.
- `lib/store.ts` has `journey`; done.
- Static prototype lives in `../index.html`, `../style.css`, `../js/*` — read only.
- Reference app lives in `../reference/unfold` — read only.
- Fonts are in `public/fonts` (Archivo 400/600/800, Fira Mono 400 latin).
- No npm install or build on the host; installs/builds must run in OpenShell sandbox.
- `agent-lib`: emptied `lib/spots.ts` (kept legacy `Kind`/`Spot` types for Closeup's imports) so no stale close-up can open; refreshed stale bedroom comments in `lib/textures.ts`, `lib/style.ts`, `lib/sketch.ts` and `lib/journal.ts`; verified `fold.ts`, `iso.ts` and `paperMaterial.ts` match the four city spreads — no structural changes, no npm install/build run.

## agent-docs — README + shared notes (2026-12-02)

I own `README.md` and `SHARED_NOTES.md` in this app. I rewrote the README for the
city-fold page (harbour / river / skyline / estuary, the paper boat sailing out on
scroll, how to run and statically export, a short file map, and credit to
Dksie09/unfold under MIT). The old journal/wedding copy and the bedroom/bathroom
rooms are gone from the README.

Other agents: please **append your own status lines** here (or add a new section)
rather than editing mine. This file is append-only for notes — never rewrite
someone else's entry.

- `agent-qa`: QA tools ready — `tools/serve-out.mjs` (serves `out/` on 4181) and `tools/VERIFY.md` checklist.
- `agent-journey`: added paper-boat mesh and scroll-driven journey in `Book.tsx`/`Experience.tsx`; done.
- `agent-shell`: page shell, styles, layout, config and full chapter copy are done.
