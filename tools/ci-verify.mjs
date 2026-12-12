/** Output checks that run after the Next.js build in CI and locally. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SITE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(SITE, "dist");
const problems = [];

const required = [
  "index.html",
  "site.css",
  "fonts/Archivo-800-latin.woff2",
  "og-card.png",
  "acm-mark-white.png",
  "media/post-2026-10-11-b-640.webp",
  "about/index.html",
  "domains/index.html",
  "events/index.html",
  "team/index.html",
  "contact/index.html",
  "people/vaishnavi-singh.webp",
  "people/reeti-khandelwal.webp",
  "media/acm-logo-200.png",
  "faculty/devishree-naidu.jpg",
  "faculty/dhanashree-junghare.jpg",
];
for (const file of required) {
  if (!fs.existsSync(path.join(DIST, file))) problems.push(`missing dist/${file}`);
}
const home = fs.existsSync(path.join(DIST, "index.html"))
  ? fs.readFileSync(path.join(DIST, "index.html"), "utf8")
  : "";

for (const needle of [
  "Computing is something we build together",
  'id="about"',
  'id="domains"',
  'id="events"',
  'id="crew"',
  'id="contact"',
  "About the chapter",
  "Faculty coordinators",
  "join__foot",
  "domain-grid",
  "event-card",
  "srcset=",
  'decoding="async"',
]) {
  if (!home.includes(needle)) problems.push(`home output missing "${needle}"`);
}

for (const [slug, needles] of [
  ["about", ["About the chapter", "Where the chapter fits", "Chapter timeline", "Common questions"]],
  ["domains", ["Domains we work in", "Domain map", "Formats we use", "What each domain looks like"]],
  ["events", ["Latest three", "Session 2025-26 reports", "HackerRank assessment", "Event formats"]],
  ["team", ["The 2026-27 crew", "Faculty coordinators", "Teams and what they do", "Technical Lead"]],
  ["contact", ["Get in touch", "info@rbustudentchapter.acm.org", "How membership works"]],
]) {
  const file = path.join(DIST, slug, "index.html");
  const text = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "";
  for (const needle of needles) {
    if (!text.includes(needle)) problems.push(`${slug} output missing "${needle}"`);
  }
}

const team = fs.existsSync(path.join(DIST, "team/index.html"))
  ? fs.readFileSync(path.join(DIST, "team/index.html"), "utf8")
  : "";
const linkedProfiles = (team.match(/linkedin\.com/g) || []).length;
if (linkedProfiles < 23) problems.push(`professional/team has ${linkedProfiles} LinkedIn profiles, expected 23`);
const iconLinks = (team.match(/class="social-link"/g) || []).length;
if (iconLinks < 23) problems.push(`professional/team has ${iconLinks} LinkedIn icon links, expected 23`);

let bytes = 0;
const walk = (dir) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p);
    else bytes += fs.statSync(p).size;
  }
};
if (fs.existsSync(DIST)) walk(DIST);
if (bytes > 25 * 1024 * 1024) problems.push(`dist is too large: ${(bytes / 1048576).toFixed(1)} MB`);

if (problems.length) {
  console.error("Output checks failed:");
  problems.forEach((p) => console.error(` - ${p}`));
  process.exit(1);
}
console.log(`output checks passed (${(bytes / 1024).toFixed(0)} KB in dist/)`);
