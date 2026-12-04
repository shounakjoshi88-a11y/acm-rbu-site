# Page template

Copy this whole folder to `pages/<your-page-slug>`.

```bash
cp -r pages/_template pages/my-page
```

Then:

1. Rename `index.html` content and write your real page.
2. Put images, scripts and styles in your folder. Use relative links so the page works at `/my-page/`.
3. Add an entry to `site.config.mjs`:

```js
{ slug: "my-page", label: "My page", source: "pages/my-page", type: "folder" }
```

4. Add a link to `NAV` in `site.config.mjs` and a `<url>` entry in `src/sitemap.xml` if the page is public.
5. Run `npm run build` and check `dist/my-page/index.html`.

The build fails on purpose if a folder under `pages/` is not registered. That keeps the site predictable.
