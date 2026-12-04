<p align="center">
  <img src="../../themes/classic/media/acm-logo-200.png" width="56" height="56" alt="ACM logo">
</p>

<h1 align="center">Archived origami engine</h1>

<p align="center">Next.js and Three.js, kept for reference. This folder is not built or deployed.</p>

![City fold journey](../../docs/assets/city-fold.svg)

> **Status:** archived. The live `/next/` page is `themes/city-fold/index.html`. The notes below describe the old engine.

## What still matters here

- `components/Book.tsx` and `lib/fold.ts` hold the fold model: page angles around a spine, floor creases and camera focus.
- `lib/paperMaterial.ts` is the paper shader. It separates ink, wash and mask so pages colour in as they turn.
- `lib/rooms.ts` and `lib/sketch.ts` draw the spreads and pop-ups with a hand-drawn renderer.
- `lib/claudeScenes.ts` holds the Canvas2D scene functions copied from the storybook reference.
- `components/Experience.tsx` is the React host with the canvas, controls and scroll journey.

To reuse this work, copy the pieces you need into a new theme under `../../themes/`. Do not build from this folder directly.

> **Legacy engine.** This folder is kept for reference only. The root build no longer builds it, and `/next/` is now served from `pages/city-fold/index.html`. The notes below describe the old Three.js version. Ask before reviving it.

This is the new website for the ACM Student Chapter at Ramdeobaba University, Nagpur. It is a Next.js app. The first thing a visitor sees is a pop up book. The book opens and a small city folds out of it. The city has a harbour, a river, a skyline and an estuary. A paper boat sits on the cover. When the visitor scrolls, the boat leaves the book and leads them down through the rest of the page. The rest of the page tells the chapter's real story: the record, what we run, recent events, the crew and how to join.

This app is not a separate deployment. The main build script in the project root (`node build.mjs`) builds the classic page and then builds this app and copies its output into `dist/next`. The classic page has a toggle called "City fold" that opens this page at `/next/`, and this page has a toggle called "Classic page" that goes back to `/`. The network page has been removed.

## Who should read this

Any group member who needs to run the site, change the text, change the city art, or understand how the animation works. You do not need to be a 3D expert to change the words or the colours.

## What you need

* Node.js version 22 or newer
* npm (it comes with Node.js)

Check with:

```bash
node -v
npm -v
```

## Run it on your computer

Open a terminal in this folder:

```bash
cd new-page/next-app
npm install
npm run dev
```

Then open http://localhost:3000 in a browser.

If port 3000 is busy, Next.js will use the next free port and print it in the terminal.

## How to use the page

* Click the book cover, or press Enter, to open it.
* Click the right arrow, or press the right arrow key, to go to the next room.
* Click the left arrow, or press the left arrow key, to go back. At the first room, this closes the book.
* Drag left or right on the book to turn pages.
* Press Escape to close the book.
* Scroll down. The boat sails out of the book and carries you through the chapter sections. Scroll up to bring it back.

The four rooms are:

1. The harbour, with a sea bridge and gulls.
2. The river, with quays and small boats.
3. The skyline, with towers and an elevated road.
4. The estuary, where the river opens into the sea.

## Build

In a normal checkout you do not build this app on its own. The project root has one script that builds everything into one folder for a single deployment:

```bash
# from the project root
node build.mjs
```

That copies the classic page into `dist`, then runs `npm run build` here and copies this app's `out` into `dist/next`. The result is one static folder you can host anywhere. You do not need a Node server.

On Vercel the build command is `node build.mjs`, the output directory is `dist`, and `installCommand` runs `npm install --prefix new-page/next-app`. The page toggle is a plain link, so it works in the static export.

If you only want to build this app on its own for a quick check:

```bash
# in this folder
npm run build
node tools/serve-out.mjs 4181
```

A standalone check serves `out` at http://localhost:4181, but fonts and assets are written for the `/next` base path, so checking inside the root build at `/next/` is the most faithful test.

## Where things live

| File or folder | What it does |
| --- | --- |
| `app/page.tsx` | All the chapter sections and the words on them. Start here to change text. |
| `app/layout.tsx` | Page title, description and fonts. |
| `app/globals.css` | All styling. Colours, spacing, panels and mobile rules. |
| `components/Experience.tsx` | The canvas, the buttons, the keyboard and drag controls, and the scroll listener. |
| `components/Book.tsx` | The 3D book. Pages, folding floors, pop up cards, the boat and the camera. |
| `lib/fold.ts` | The maths that decides where every page and floor sits. |
| `lib/sketch.ts` | The little hand drawn canvas renderer. It makes wobbly lines and watercolour fills. |
| `lib/rooms.ts` | The drawings for the four city rooms, the cover and the paper boat. |
| `lib/paperMaterial.ts` | The shader that makes surfaces look like paper with ink on it. |
| `lib/textures.ts` | Turns each drawing into a texture the 3D scene can use. |
| `lib/store.ts` | Shared animation numbers such as open, current room and journey. |
| `lib/spots.ts` | Empty on purpose. The old journal writing spots are gone. |
| `public/fonts` | The font files used by the page. |
| `tools/serve-out.mjs` | Tiny local server for the export. |
| `tools/VERIFY.md` | Checklist to use after a build. |
| `SHARED_NOTES.md` | The shared place where agents and group members leave notes. |

## How the fold works, in plain words

The book has one spine in the middle. Every page turns around that spine. The room you look at always opens to a right angle. The other pages share what is left of the half circle, so far away pages fold into neat stacks.

Each room has a floor made from a square of paper creased corner to corner. When the walls are at a right angle, the floor lies flat. As the walls close, the crease rises like a tent. When the book shuts, the floor stands upright and gets out of the way.

The furniture is flat paper cards. They stand up only when a room is fully open. When the room starts to fold, they lie down again.

Each surface starts as a pen drawing. As its room comes to the front, colour washes in. This is why the open room looks coloured and the rooms behind it look like sketches.

## How the scroll journey works

There is one number called `journey`. It goes from 0 to 1 as you scroll.

While `journey` is 0, the book sits still in the hero. After the first screen has passed, the number starts to rise. Three things happen together:

* The boat moves forward and gets bigger.
* The book slides down and gets smaller.
* The camera turns back to a front view so the boat stays in frame.

The chapter sections sit above the canvas and scroll normally. The boat stays visible to the right of them on desktop. On a phone the book sits below the headline so it does not cover the words.

## How to change the chapter text

Open `app/page.tsx`. Each section is a `<section>` with an id such as `#record`. Change the words inside it.

Use the real chapter facts from `src/index.html` in the project root. Do not invent numbers, dates or names. If you need a new fact, ask the crew first.

## How to change the city art

Open `lib/rooms.ts`. The colours are named at the top, for example `SEA`, `STONE` and `BRICK`. Each room has four drawings: `left`, `right`, `floor` and `popups`.

The drawings are made with small commands from `lib/sketch.ts`:

* `s.line(...)` draws a line.
* `s.box(...)` draws a box with a colour.
* `s.blob(...)` draws a soft round shape.
* `s.stroke(...)` draws a wobbly path through points.
* `s.washAll(...)` paints the whole surface.
* `s.text(...)` writes text.
* `s.mark(...)` is not used here. The city book has no writing spots.

Keep the drawings simple. Lines should look hand made, not perfect. That is the whole style of the book.

## How to change the paper look

Two places:

* `app/globals.css` controls the page background, the cream panels, the type and the mobile layout.
* `lib/paperMaterial.ts` controls the paper grain, the ink colour, the soft light and the hatching on shaded faces.

Change one thing at a time and rebuild. The paper look is easy to spoil with too much colour or too many shadows.

## Team workflow

The port was done by five agents working at once. `SHARED_NOTES.md` is the common place they used to talk to each other. Each area has an owner so two people do not edit the same file.

If you are making a change, add a short line to the notes saying what you changed. Do not erase other people's notes. Write your own line below theirs.

The owners are:

* journey: `components/Book.tsx` and `components/Experience.tsx`
* shell: `app/globals.css`, `app/layout.tsx`, `app/page.tsx`, `next.config.ts`
* library: `lib/` except `lib/rooms.ts` and `lib/store.ts`
* docs: `README.md` and `SHARED_NOTES.md`
* QA: `tools/`

## Common problems

**The book is blank.** The drawings are made when the page loads. Wait a second. If it stays blank, open the browser console and look for an error. Check that WebGL is available.

**Fonts look wrong.** Check that `public/fonts` contains the `.woff2` files. The names must match the ones in `app/globals.css`.

**The book will not open.** Click the cover or press Enter. If the right arrow is grey, the book is still closed. Open it first.

**Scrolling does nothing to the boat.** The boat only starts moving after the hero has passed. Scroll further down. The number `journey` in `lib/store.ts` shows the progress.

**The page looks wrong on a phone.** Check the rules at the bottom of `app/globals.css`. The canvas is moved down so the book sits below the headline.

**The build fails.** Run `npm install` again, then `npm run build`. Read the first error in the terminal. Most build errors come from a missing bracket or a bad import.

## Credits and licence

The folding book mechanism and the paper shader come from Dksie09/unfold. That project is MIT licensed. See `LICENSE` in this folder. The city art, the paper boat and the ACM RBU chapter words are for this chapter site.
