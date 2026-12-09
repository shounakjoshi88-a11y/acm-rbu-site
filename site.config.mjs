/**
 * Single source of truth for the pages in this site.
 *
 * To add a page:
 *   1. Copy themes/_template to themes/<your-page> and build it there.
 *   2. Add one entry to PAGES below.
 *   3. Add a link to NAV and an entry to themes/classic/sitemap.xml if it is public.
 *
 * `slug: ""` means the site root. Every other slug becomes dist/<slug>/.
 */

export const PAGES = [
  {
    slug: "",
    label: "Classic page",
    source: "themes/classic",
    type: "files",
    files: [
      "index.html",
      "site.css",
      "ink.css",
      "fonts.css",
      "scene.js",
      "site.js",
      "robots.txt",
      "sitemap.xml",
    ],
    dirs: ["media"],
  },
  {
    slug: "next",
    label: "City fold",
    source: "themes/city-fold",
    type: "folder",
  },
  {
    slug: "professional",
    label: "Professional",
    source: "themes/professional",
    type: "folder",
  },
];

export const NAV = [
  { label: "Classic page", href: "/" },
  { label: "City fold", href: "/next/" },
  { label: "Professional", href: "/professional/" },
];

export const REDIRECTS = [
  { source: "/net.html", destination: "/", permanent: true },
  { source: "/net", destination: "/", permanent: true },
];
