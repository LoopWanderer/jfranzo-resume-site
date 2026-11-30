// Converts each portfolio's 5 PNG images to WebP for the site.
//
//   node scripts/import-portfolio-images.mjs [path/to/Portfolios]
//
// Source (default ../Portfolios) is opened read-only: nothing is ever written
// there. Output: public/images/projects/<slug>/<n>-<name>.webp
// e.g. "aloan-3-document-ai.png" -> "public/images/projects/aloan/3-document-ai.webp"

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE = path.resolve(process.argv[2] ?? path.join(ROOT, "..", "Portfolios"));
const OUT = path.join(ROOT, "public", "images", "projects");
const { projects } = JSON.parse(
  fs.readFileSync(path.join(ROOT, "scripts", "portfolio-sources.json"), "utf8")
);

const IMAGE_RE = /-(\d)-([a-z0-9-]+)\.png$/i;
let total = 0;
const problems = [];

for (const { folder, slug } of projects) {
  const dir = path.join(SOURCE, folder);
  if (!fs.existsSync(dir)) {
    problems.push(`${slug}: source folder not found (${folder})`);
    continue;
  }
  const pngs = fs
    .readdirSync(dir)
    .filter((f) => IMAGE_RE.test(f))
    .sort((a, b) => Number(a.match(IMAGE_RE)[1]) - Number(b.match(IMAGE_RE)[1]));
  if (pngs.length !== 5) problems.push(`${slug}: expected 5 images, found ${pngs.length}`);

  const outDir = path.join(OUT, slug);
  fs.mkdirSync(outDir, { recursive: true });

  for (const png of pngs) {
    const [, n, name] = png.match(IMAGE_RE);
    const target = path.join(outDir, `${n}-${name.toLowerCase()}.webp`);
    // Read into memory first so sharp never holds a handle on the source file.
    const input = fs.readFileSync(path.join(dir, png));
    await sharp(input).webp({ quality: 88, effort: 5 }).toFile(target);
    total++;
  }
  console.log(`${slug.padEnd(18)} ${pngs.length} images`);
}

console.log(`\n${total} images written to ${path.relative(ROOT, OUT)}`);
if (problems.length) {
  console.error("\nProblems:\n  " + problems.join("\n  "));
  process.exitCode = 1;
}
