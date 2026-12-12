/**
 * Single source of truth for the pages in this site.
 *
 * The Professional theme is the site. Its source is themes/professional and
 * it builds to the root, so the homepage is the Professional overview.
 */

export const PAGES = [
  {
    slug: "",
    label: "Professional",
    source: "themes/professional",
    type: "folder",
  },
];

export const NAV = [{ label: "Home", href: "/" }];

export const REDIRECTS = [];
