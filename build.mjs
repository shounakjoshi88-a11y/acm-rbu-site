#!/usr/bin/env node
/**
 * Assemble the ACM RBU site into dist/.
 *
 * Pure static output: the page, its styles, the 3D scene, and the media folder
 * (logo, photos, self-hosted fonts). Nothing is generated for the visitor and
 * nothing needs a server.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execSync } from "node:child_process";

const SITE = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(SITE, "src");
const DIST = path.join(SITE, "dist");

const log = (...a) => console.log(...a);
const FILES = [
  "index.html",
  "site.css",
  "ink.css",
  "fonts.css",
  "scene.js",
  "site.js",
  "robots.txt",
  "sitemap.xml",
];
const DIRS = ["media"];

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

for (const f of FILES) {
  const from = path.join(SRC, f);
  if (!fs.existsSync(from)) {
    console.error(`missing ${from}`);
    process.exit(1);
  }
  fs.copyFileSync(from, path.join(DIST, f));
  log("copy", f);
}

for (const d of DIRS) {
  const from = path.join(SRC, d);
  if (!fs.existsSync(from)) {
    console.error(`missing ${from}`);
    process.exit(1);
  }
  fs.cpSync(from, path.join(DIST, d), { recursive: true });
  log("copy", d + "/");
}

/* The city-fold Next.js page ships inside the same deployment, served at
   /next/. It is a static export copied in; the page toggle switches to it.
   Its node_modules are installed at install time, not committed. */
const NEXT = path.join(SITE, "new-page", "next-app");
if (fs.existsSync(NEXT)) {
  log("build next-app");
  execSync("npm run build", { cwd: NEXT, stdio: "inherit" });
  fs.cpSync(path.join(NEXT, "out"), path.join(DIST, "next"), { recursive: true });
  log("copy next-app -> next/");

  // The landing page is a self-contained, hand-authored HTML file. Serve it
  // directly at /next/ instead of loading it through a client-side fetch:
  // no 1MB runtime parse, no Next/React chunks on this route.
  const LANDING = path.join(NEXT, "public", "landing.html");
  if (fs.existsSync(LANDING)) {
    fs.copyFileSync(LANDING, path.join(DIST, "next", "index.html"));
    log("use landing.html as next/index.html");
  }
}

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
