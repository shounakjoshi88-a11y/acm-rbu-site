#!/usr/bin/env node
/**
 * Build the ACM RBU site as a Next.js static export.
 *
 * The visual source of truth stays in themes/. This script:
 *   1. copies theme assets into public/
 *   2. generates React page modules from each theme's HTML
 *   3. runs `next build`
 *   4. copies the static export into dist/
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execSync } from "node:child_process";
import { PAGES } from "./site.config.mjs";

const SITE = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC = path.join(SITE, "public");
const OUT = path.join(SITE, "out");
const DIST = path.join(SITE, "dist");
const log = (...a) => console.log(...a);

// 1. assets from each theme
fs.rmSync(PUBLIC, { recursive: true, force: true });
fs.mkdirSync(PUBLIC, { recursive: true });

for (const page of PAGES) {
  const from = path.join(SITE, page.source);
  const to = page.slug ? path.join(PUBLIC, page.slug) : PUBLIC;
  fs.mkdirSync(to, { recursive: true });
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    if (entry.name === "index.html" || entry.name === "README.md") continue;
    fs.cpSync(path.join(from, entry.name), path.join(to, entry.name), { recursive: true });
  }
  log(`assets: ${page.source} -> ${page.slug || "root"}/`);
}

// 2 + 3. generate page modules and run Next.js
execSync("npm run next:build", { cwd: SITE, stdio: "inherit" });

// 4. publish the static export
fs.rmSync(DIST, { recursive: true, force: true });
fs.cpSync(OUT, DIST, { recursive: true });

let bytes = 0;
const walk = (dir) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p);
    else bytes += fs.statSync(p).size;
  }
};
walk(DIST);
log(`built ${(bytes / 1024).toFixed(0)} KB into ${path.relative(SITE, DIST)}/`);
