/** Basic accessibility checks on the built static pages. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SITE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const problems = [];
const pages = ["index.html", "next/index.html"];

for (const page of pages) {
  const file = path.join(SITE, "dist", page);
  if (!fs.existsSync(file)) {
    problems.push(`missing dist/${page}`);
    continue;
  }
  const html = fs.readFileSync(file, "utf8");
  const label = page.startsWith("next/") ? "city" : "classic";

  for (const match of html.matchAll(/<img\b([^>]*)>/gi)) {
    if (!/\balt\s*=/.test(match[1])) problems.push(`${label}: img without alt (${match[1].slice(0, 50)})`);
  }

  for (const match of html.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/gi)) {
    const attrs = match[1];
    const text = match[2].replace(/<[^>]+>/g, "").trim();
    if (!/\baria-label\s*=/.test(attrs) && !text) {
      problems.push(`${label}: button without label (${attrs.slice(0, 50)})`);
    }
  }

  if (!/<html[^>]+lang=/.test(html)) problems.push(`${label}: html missing lang`);
  if (!/<main\b/.test(html)) problems.push(`${label}: missing main landmark`);
}

if (problems.length) {
  console.error("Accessibility checks failed:");
  problems.forEach((p) => console.error(` - ${p}`));
  process.exit(1);
}
console.log("accessibility checks passed");
