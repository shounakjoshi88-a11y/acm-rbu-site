#!/usr/bin/env node
/**
 * Assemble the ACM RBU site into dist/.
 *
 * Every page is declared in site.config.mjs. This script only copies files,
 * so the output is plain static HTML, CSS and JavaScript with no server.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PAGES } from "./site.config.mjs";

const SITE = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(SITE, "dist");
const log = (...a) => console.log(...a);

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

function copyFilePage(page, dest) {
  for (const name of page.files) {
    const from = path.join(SITE, page.source, name);
    if (!fs.existsSync(from)) throw new Error(`missing ${from} (declared in site.config.mjs)`);
    fs.copyFileSync(from, path.join(dest, name));
    log("  file", `${page.source}/${name}`);
  }
  for (const name of page.dirs ?? []) {
    const from = path.join(SITE, page.source, name);
    if (!fs.existsSync(from)) throw new Error(`missing ${from}/ (declared in site.config.mjs)`);
    fs.cpSync(from, path.join(dest, name), { recursive: true });
    log("  dir ", `${page.source}/${name}/`);
  }
}

function copyFolderPage(page, dest) {
  const from = path.join(SITE, page.source);
  if (!fs.existsSync(from)) throw new Error(`missing ${from}/ (declared in site.config.mjs)`);
  fs.cpSync(from, dest, { recursive: true });
  log("  dir ", `${page.source}/ -> ${page.slug || "root"}/`);
}

for (const page of PAGES) {
  const dest = page.slug ? path.join(DIST, page.slug) : DIST;
  fs.mkdirSync(dest, { recursive: true });
  log(`page: ${page.label} -> /${page.slug}/`);
  if (page.type === "files") copyFilePage(page, dest);
  else if (page.type === "folder") copyFolderPage(page, dest);
  else throw new Error(`unknown page type "${page.type}" for ${page.slug}`);
}

// Catch a folder someone added but forgot to register.
const themesRoot = path.join(SITE, "themes");
if (fs.existsSync(themesRoot)) {
  const registered = new Set(PAGES.map((p) => path.basename(p.source)));
  for (const entry of fs.readdirSync(themesRoot, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name.startsWith("_")) continue;
    if (!registered.has(entry.name)) {
      throw new Error(`themes/${entry.name}/ is not in site.config.mjs. Add a PAGES entry.`);
    }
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
