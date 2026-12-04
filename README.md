# ACM RBU Student Chapter website

One site, one build, one deployment. The output is plain static HTML, CSS and JavaScript. No server is needed to visit it.

The site has two live themes today:

- **Classic** at `/`: the paper and ink page with the chapter record, programmes and crew.
- **City fold** at `/next/`: the animated pop-up storybook landing page.

The **Classic / City fold** switch in either page header moves between them.

## Quick start

You need Node.js 22 or newer.

```bash
# from this folder
npm run build        # writes dist/
npm run serve        # serves dist/ at http://127.0.0.1:4174
```

There is no install step for the site itself. The legacy Next.js engine has its own dependencies, but it is not built or deployed.

## Folder tree

```
acm-rbu/
  README.md              this guide
  site.config.mjs        theme registry and nav, the place to connect new themes
  build.mjs              copies every registered theme into dist/
  package.json           build and serve scripts
  vercel.json            deploy settings, redirects and cache headers
  serve.mjs              local preview server

  themes/                every theme lives in this one master folder
    README.md            short guide for contributors
    _template/           copy this to start a new theme, ignored by the build
    classic/             the paper and ink page, served at /
      index.html
      site.css
      ink.css
      fonts.css
      scene.js
      site.js
      sitemap.xml        add new public URLs here
      robots.txt
      media/             logo, photos, fonts
    city-fold/           the animated storybook, served at /next/
      index.html
      faculty/           coordinator photos

  legacy/
    next-app/            old Next.js Three.js engine, not built or deployed

  new-page/              design experiments and the approved boat artwork
  docs/                  specs, plans and README badges
  aw/                    unrelated old experiment, not built
```

The old `src/` path is gone. Everything that used to be in `src/` is now in `themes/classic/`.

## Add a theme

The build is driven by `site.config.mjs`. One entry means one URL.

1. Copy the template:

   ```bash
   cp -r themes/_template themes/my-theme
   ```

2. Put your page in `themes/my-theme/index.html`. Add `style.css`, `script.js` and an `assets/` folder there if you need them. Use relative links such as `assets/photo.jpg`, because the whole folder is copied to `dist/my-theme/`.

3. Register it in `site.config.mjs`:

   ```js
   { slug: "my-theme", label: "My theme", source: "themes/my-theme", type: "folder" }
   ```

   `slug` becomes the URL path. `source` is the folder path. `type: "folder"` copies everything in that folder.

4. Connect it to the rest of the site:
   - Add a link to `NAV` in `site.config.mjs` if it belongs in page headers.
   - Add a `<url>` entry to `themes/classic/sitemap.xml` if it is public.
   - Add a link inside the page back to `/` so visitors can return.

5. Build and check:

   ```bash
   npm run build
   # look at dist/my-theme/index.html
   ```

The build stops with a clear error if you add a folder under `themes/` but forget to register it. Folders whose names start with `_` are ignored.

### Classic theme files

The classic theme is registered with `type: "files"` because it copies a fixed list. If you add a new CSS or JS file there, add its name to the `files` array in `site.config.mjs`. Add new folders to `dirs`.

## Build and deploy

`npm run build` runs `build.mjs`:

1. It empties `dist/`.
2. It reads `site.config.mjs`.
3. It copies each registered theme to `dist/<slug>/`. The classic theme with `slug: ""` goes to the root of `dist/`.
4. It reports the total size.

Vercel uses the same script:

- Build command: `node build.mjs`
- Output directory: `dist`
- Framework: Other / `null`
- No install command is required

`vercel.json` also holds the permanent redirects from `/net.html` and `/net` to `/`, plus cache headers for classic assets. Every push to `main` builds and deploys automatically.

## Content rules

Do not invent facts. Names, roles, dates, events, questions and answers come from the chapter and its official site. The coordinator photos come from the RBU faculty site. The student photo URLs point at the chapter blog, which has been unreliable, so the page falls back to initials if a photo is missing.

Before changing a number, name or date, check the source with the chapter.

## Legacy and experiments

- `legacy/next-app/` is the earlier Three.js origami engine. It is kept for reference and possible reuse. It is not part of the site build.
- `new-page/` holds design work such as `svg art/paper-boat.svg` and the unfolded reference. It is not built.
- `aw/` is an old separate experiment. It is not built.
- `docs/superpowers/` holds design notes and implementation plans.

If you want to bring the Three.js engine back, ask first. It needs its own install and build step, and `site.config.mjs` would need a new page type for it.

## Credits

The classic page and chapter words belong to ACM RBU Student Chapter, Ramdeobaba University, Nagpur. The City fold page was hand-authored and is kept as one self-contained HTML file. The old fold mechanism came from Dksie09/unfold, MIT license, kept in `legacy/next-app/LICENSE`.
