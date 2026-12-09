/** Check local links and images in Markdown documentation. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SITE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const problems = [];

const walk = (dir, out = []) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (["node_modules", ".next", "out", "dist", "reference", ".git"].includes(entry.name)) continue;
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p, out);
    else if (entry.name.endsWith(".md")) out.push(p);
  }
  return out;
};

for (const file of walk(SITE)) {
  const text = fs.readFileSync(file, "utf8");
  const rel = path.relative(SITE, file).replace(/\\/g, "/");

  // Historical notes and archived engines are kept as they were written.
  if (rel.startsWith("archive/") || rel.startsWith("docs/superpowers/") || rel.startsWith("resources/")) continue;

  if (text.includes("\u2014")) problems.push(`${rel} contains an em dash`);

  const refs = [
    ...[...text.matchAll(/\]\(([^)]+)\)/g)].map((m) => m[1]),
    ...[...text.matchAll(/<img\b[^>]*\bsrc=["']([^"']+)["']/gi)].map((m) => m[1]),
  ];

  for (const raw of refs) {
    const target = raw.split("#")[0].split("?")[0].trim();
    if (!target) continue;
    if (/^(https?:|mailto:|tel:|data:|\/\/)/i.test(target)) continue;
    const resolved = path.resolve(path.dirname(file), target);
    if (!fs.existsSync(resolved)) problems.push(`${rel}: broken local link ${target}`);
  }
}

if (problems.length) {
  console.error("Documentation checks failed:");
  problems.forEach((p) => console.error(` - ${p}`));
  process.exit(1);
}
console.log("documentation checks passed");
