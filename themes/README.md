# Themes

Every theme of the site lives in this one folder. The build reads `site.config.mjs` and copies each registered theme to its own URL.

```
themes/
  _template/      starting point, ignored by the build
  classic/        the paper and ink page, served at /
  city-fold/      the animated storybook page, served at /next/
  <your-theme>/   your page, served at /<your-theme>/
```

## Add a theme

1. Copy the template:

   ```bash
   cp -r themes/_template themes/my-theme
   ```

2. Put your page in `themes/my-theme/index.html`. Add `style.css`, `script.js`, `assets/`, or anything else inside that folder. Use relative links such as `assets/photo.jpg`, because the whole folder is copied to `dist/my-theme/`.

3. Register it in `site.config.mjs`:

   ```js
   { slug: "my-theme", label: "My theme", source: "themes/my-theme", type: "folder" }
   ```

   `slug` becomes the URL path. `source` is the folder path. `type: "folder"` copies everything in that folder.

4. Connect it:
   - Add a link to `NAV` in `site.config.mjs` if it belongs in page headers.
   - Add a `<url>` entry to `themes/classic/sitemap.xml` if it is public.
   - Add a link inside the page back to `/`.

5. Build and check:

   ```bash
   npm run build
   # output: dist/my-theme/index.html
   ```

Folders that start with `_` are ignored. Any other folder under `themes/` that is not registered makes the build fail with a clear message.

## Existing themes

### classic

The original paper and ink page. It uses `type: "files"` in the registry because it copies a fixed list of files plus `media/`. If you add a new CSS or JS file there, add its name to the `files` array in `site.config.mjs`. The sitemap lives here.

### city-fold

A self-contained landing page. `index.html` is the whole page and `faculty/` holds the two coordinator photos. It is copied to `dist/next/`, so `/next/` serves `index.html`. The Classic / City fold switch lives in the page header and links back to `/`.
