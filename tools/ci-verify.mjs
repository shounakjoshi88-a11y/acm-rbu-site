/** Output checks that run after the Next.js build in CI and locally. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SITE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(SITE, "dist");
const problems = [];

const required = [
  "index.html",
  "next/index.html",
  "professional/index.html",
  "professional/site.css",
  "professional/fonts/Archivo-800-latin.woff2",
  "professional/og-card.png",
  "professional/acm-mark-white.png",
  "professional/media/post-2026-10-11-b-640.webp",
  "professional/media/post-2025-12-winter-320.webp",
  "professional/about/index.html",
  "professional/domains/index.html",
  "professional/events/index.html",
  "professional/team/index.html",
  "professional/contact/index.html",
  "professional/people/vaishnavi-singh.webp",
  "professional/people/reeti-khandelwal.webp",
  "media/acm-logo-200.png",
  "next/faculty/devishree-naidu.jpg",
  "next/faculty/dhanashree-junghare.jpg",
];
for (const file of required) {
  if (!fs.existsSync(path.join(DIST, file))) problems.push(`missing dist/${file}`);
}
if (fs.existsSync(path.join(DIST, "net.html"))) problems.push("dist/net.html should not exist");

const classic = fs.existsSync(path.join(DIST, "index.html")) ? fs.readFileSync(path.join(DIST, "index.html"), "utf8") : "";
const city = fs.existsSync(path.join(DIST, "next/index.html")) ? fs.readFileSync(path.join(DIST, "next/index.html"), "utf8") : "";
const professional = fs.existsSync(path.join(DIST, "professional/index.html"))
  ? fs.readFileSync(path.join(DIST, "professional/index.html"), "utf8")
  : "";
const citySource = fs.existsSync(path.join(SITE, "generated/city-fold.ts"))
  ? fs.readFileSync(path.join(SITE, "generated/city-fold.ts"), "utf8")
  : "";

for (const [label, text, needles] of [
  ["classic", classic, ["Where computing is built", "data-stage", "City fold", "The record", "Prajwalan 2K26", "/professional/team/", "320w"]],
  ["city", city, ['id="stage"', 'id="top"', 'id="chapters"', 'id="foot"']],
  ["city source", citySource, ["City fold", "faculty/devishree-naidu.jpg", "buildRiver"]],
  ["professional", professional, ["Computing is something we build together", "id=\"about\"", "id=\"domains\"", "id=\"events\"", "id=\"crew\"", "id=\"contact\"", "About the chapter", "Faculty coordinators", "join__foot", "domain-grid", "event-card", "style-switch", "aria-label=\"Page style\"", "srcset=", "decoding=\"async\""]],
]) {
  for (const needle of needles) {
    if (!text.includes(needle)) problems.push(`${label} output missing "${needle}"`);
  }
}

for (const [slug, needles] of [
  ["about", ["About the chapter", "Where the chapter fits", "Chapter timeline", "Common questions", "style-switch"]],
  ["domains", ["Domains we work in", "Domain map", "Formats we use", "What each domain looks like"]],
  ["events", ["Latest three", "Session 2025-26 reports", "HackerRank assessment", "Event formats"]],
  ["team", ["The 2026-27 crew", "Faculty coordinators", "Teams and what they do", "Technical Lead"]],
  ["contact", ["Get in touch", "info@rbustudentchapter.acm.org", "How membership works"]],
]) {
  const file = path.join(DIST, "professional", slug, "index.html");
  const text = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "";
  for (const needle of needles) {
    if (!text.includes(needle)) problems.push(`professional/${slug} output missing "${needle}"`);
  }
}

const team = fs.existsSync(path.join(DIST, "professional/team/index.html"))
  ? fs.readFileSync(path.join(DIST, "professional/team/index.html"), "utf8")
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
