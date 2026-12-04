<p align="center">
  <img src="classic/media/acm-logo-200.png" width="64" height="64" alt="ACM RBU site logo">
</p>

<h1 align="center">Themes</h1>

<p align="center">Every live page of the site lives in this one master folder.</p>

![Theme folder map](../docs/assets/site-map.svg)

| Folder | URL | Build type |
| --- | --- | --- |
| `classic/` | `/` | `files`, a fixed list plus `media/` |
| `city-fold/` | `/next/` | `folder`, the whole folder is copied |
| `_template/` | none | Ignored, starting point |

## Add a theme

![Add a theme](../docs/assets/add-theme.svg)

```bash
cp -r _template my-theme
```

Then:

1. Edit `my-theme/index.html`. Add `style.css`, `script.js` and `assets/` inside your folder. Use relative links such as `assets/photo.jpg`.
2. Add an entry to `../site.config.mjs`:

   ```js
   { slug: "my-theme", label: "My theme", source: "themes/my-theme", type: "folder" }
   ```

3. Add a link to `NAV` in `../site.config.mjs` and a `<url>` entry to `classic/sitemap.xml` if the page is public.
4. Add a link inside the page back to `/`.
5. From the repo root, run `npm run build`. Check `dist/my-theme/index.html`.

Any folder under `themes/` that is not registered makes the build fail with a clear message. Folders starting with `_` are ignored.

## Classic theme

`classic/` is the original paper and ink page. It uses `type: "files"` because the build copies a fixed list. If you add a new CSS or JS file there, add its name to the `files` array in `../site.config.mjs`. Add new folders to `dirs`. The public sitemap lives at `classic/sitemap.xml`.

## City fold theme

`city-fold/index.html` is a self-contained landing page. `faculty/` holds the two coordinator photos. The folder is copied to `dist/next/`, so `/next/` serves `index.html`. The Classic / City fold switch in the header links back to `/`.

