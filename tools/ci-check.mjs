/** Source checks that run before the Next.js build in CI and locally. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const SITE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const { PAGES } = await import(pathToFileURL(path.join(SITE, "site.config.mjs")).href);
const problems = [];

for (const page of PAGES) {
  const dir = path.join(SITE, page.source);
  if (!fs.existsSync(path.join(dir, "index.html"))) problems.push(`missing ${page.source}/index.html`);
  if (!fs.existsSync(path.join(dir, "README.md"))) problems.push(`missing ${page.source}/README.md`);
  if (!page.slug && page.type !== "files" && page.type !== "folder") problems.push(`root theme must be type files or folder: ${page.source}`);
  if (page.slug && page.type !== "folder") problems.push(`${page.slug} must be type: folder`);
}

const themesRoot = path.join(SITE, "themes");
const registered = new Set(PAGES.map((p) => path.basename(p.source)));
for (const entry of fs.readdirSync(themesRoot, { withFileTypes: true })) {
  if (!entry.isDirectory() || entry.name.startsWith("_")) continue;
  if (!registered.has(entry.name)) problems.push(`themes/${entry.name}/ is not registered in site.config.mjs`);
}

const walk = (dir, out = []) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".next" || entry.name === "out" || entry.name === "dist" || entry.name === "reference") continue;
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
};

for (const file of walk(SITE).filter((f) => path.basename(f) === "README.md")) {
  const text = fs.readFileSync(file, "utf8");
  if (text.includes("\u2014")) problems.push(`${path.relative(SITE, file)} contains an em dash`);
}

const pkg = JSON.parse(fs.readFileSync(path.join(SITE, "package.json"), "utf8"));
for (const script of ["build", "check", "verify", "generate"]) {
  if (!pkg.scripts?.[script]) problems.push(`package.json missing script: ${script}`);
}
if (!pkg.engines?.node) problems.push("package.json missing engines.node");

if (problems.length) {
  console.error("Source checks failed:");
  problems.forEach((p) => console.error(` - ${p}`));
  process.exit(1);
}
console.log(`source checks passed (${PAGES.length} themes registered)`);
