// Builds the atlas from src/template.html + src/data/*.js.
//   node build.mjs            -> stack-revision-atlas.html (standalone) + dist/atlas.html (artifact fragment)
//   node build.mjs --urls     -> also prints every URL in the data, one per line
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = dirname(fileURLToPath(import.meta.url));
const dataDir = join(root, "src", "data");
const data = readdirSync(dataDir).filter(f => f.endsWith(".js")).sort()
  .map(f => readFileSync(join(dataDir, f), "utf8")).join("\n");

// Validate the data before shipping it.
const ctx = { ATLAS: [], EXTRA: {} };
ctx.ADD = (id, x) => { ctx.EXTRA[id] = x; };
vm.runInNewContext(data, ctx);
const urls = new Set();
let problems = 0;
for (const T of ctx.ATLAS) {
  const tracks = new Set(T.tracks.map(t => t[0]));
  const titles = new Set();
  const simple = (ctx.EXTRA[T.id] || {}).topics || {};
  const known = new Set(T.topics.map(t => t.t));
  for (const k of Object.keys(simple)) if (!known.has(k)) { console.error(`${T.id}: plain text for unknown topic "${k}"`); problems++; }
  for (const t of T.topics) if (!simple[t.t] && !t.s) { console.error(`${T.id}: no plain text for "${t.t}"`); problems++; }
  const pics = Object.values(simple).filter(v => v[1]).length + T.topics.filter(t => t.d).length;
  console.error(`${T.name.padEnd(11)} ${pics} topic diagrams`);
  for (const t of T.topics) {
    if (!tracks.has(t.k)) { console.error(`${T.id}: unknown track "${t.k}" on "${t.t}"`); problems++; }
    if (![1, 2, 3, 4].includes(t.l)) { console.error(`${T.id}: bad level on "${t.t}"`); problems++; }
    if (titles.has(t.t)) { console.error(`${T.id}: duplicate title "${t.t}"`); problems++; }
    titles.add(t.t);
    (t.r || []).forEach(r => urls.add(r[1]));
  }
  T.resources.forEach(g => g[1].forEach(r => urls.add(r[1])));
  const perLevel = [1, 2, 3, 4].map(l => T.topics.filter(t => t.l === l).length).join("/");
  const links = T.resources.reduce((n, g) => n + g[1].length, 0);
  console.error(`${T.name.padEnd(11)} ${String(T.topics.length).padStart(3)} topics (L1-4: ${perLevel}), ${links} reading-list links`);
}
if (data.includes("</script")) { console.error("data contains </script"); problems++; }
if (problems) process.exit(1);

const [head, body] = readFileSync(join(root, "src", "template.html"), "utf8").split("<!--BODY-->");
const filled = body.replace("/*__DATA__*/", () => data);

mkdirSync(join(root, "dist"), { recursive: true });
writeFileSync(join(root, "dist", "atlas.html"), head + filled);
const page = `<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<meta name="description" content="Quick revision charts, plain-language notes, diagrams and reading lists for JavaScript, React, Next.js, Node.js, NestJS, Python, SQL and MongoDB.">\n${head}</head>\n<body>\n${filled}</body>\n</html>\n`;
writeFileSync(join(root, "stack-revision-atlas.html"), page);
// site/ is the folder to hand to any static host: it holds only index.html.
mkdirSync(join(root, "site"), { recursive: true });
writeFileSync(join(root, "site", "index.html"), page);
console.error(`${urls.size} unique URLs`);
if (process.argv.includes("--urls")) console.log([...urls].join("\n"));
