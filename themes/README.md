# Extra pages

Every page of the site except the classic root page lives in its own folder here.

```
pages/
  _template/      starting point, ignored by the build
  city-fold/      the City fold landing page, served at /next/
  <your-page>/    your page, served at /<your-page>/
```

## Add a page

1. Copy the template:
   ```bash
   cp -r pages/_template pages/my-page
   ```
2. Edit `pages/my-page/index.html`. Add `style.css`, `script.js`, `assets/`, or anything else inside that folder. Use relative paths such as `assets/photo.jpg`; the whole folder is copied to `dist/my-page/`.
3. Register the page in `site.config.mjs`:
   ```js
   { slug: "my-page", label: "My page", source: "pages/my-page", type: "folder" }
   ```
   `slug` is the URL path. `source` is the folder path. `type: "folder"` copies everything.
4. If people should be able to find it, add it to `NAV` in `site.config.mjs` and add a `<url>` block to `src/sitemap.xml`.
5. Build and check:
   ```bash
   npm run build
   # output: dist/my-page/index.html
   ```

Folders that start with `_` are ignored. Any other folder under `pages/` that is not registered makes the build fail with a clear message.

## City fold page

`pages/city-fold/index.html` is a self-contained landing page. It uses `faculty/` for the two coordinator photos. It is copied to `dist/next/`, so `/next/` serves `index.html`. The Classic / City fold switch lives in the page header and links back to `/`.
