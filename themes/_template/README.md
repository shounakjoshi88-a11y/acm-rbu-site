<p align="center">
  <img src="../professional/media/acm-logo-200.png" width="56" height="56" alt="ACM RBU site logo">
</p>

<h1 align="center">Theme template</h1>

![Add a theme](../../docs/assets/add-theme.svg)

Copy this folder to `themes/<your-theme-slug>`:

```bash
cp -r themes/_template themes/my-theme
```

Then:

1. Write your real page in `index.html`. No lorem ipsum.
2. Put images, styles and scripts inside your folder. Use relative paths such as `assets/photo.jpg`.
3. Add an entry to `site.config.mjs`:

   ```js
   { slug: "my-theme", label: "My theme", source: "themes/my-theme", type: "folder" }
   ```

4. Add a link to `NAV` in `site.config.mjs` and a `<url>` entry in `themes/classic/sitemap.xml` if the page is public.
5. Run `npm run build` and check `dist/my-theme/index.html`.

The build fails on purpose if a folder under `themes/` is not registered. That keeps the site predictable. Full notes are in [`themes/README.md`](../README.md).

