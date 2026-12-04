# Page template

Copy this whole folder to `themes/<your-theme-slug>`.

```bash
cp -r themes/_template themes/my-theme
```

Then:

1. Rename `index.html` content and write your real page.
2. Put images, scripts and styles in your folder. Use relative links so the page works at `/my-page/`.
3. Add an entry to `site.config.mjs`:

```js
{ slug: "my-theme", label: "My theme", source: "themes/my-theme", type: "folder" }
```

4. Add a link to `NAV` in `site.config.mjs` and a `<url>` entry in `themes/classic/sitemap.xml` if the page is public.
5. Run `npm run build` and check `dist/my-theme/index.html`.

The build fails on purpose if a folder under `themes/` is not registered. That keeps the site predictable.
