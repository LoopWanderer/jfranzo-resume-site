// Validates every case study in content/projects against the site's schema
// and the industry / skill taxonomies in content/taxonomy.
//
//   node scripts/validate-case-studies.mjs [slug ...]
//
// Exits non-zero if any file has errors. Warnings do not fail the run.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PROJECTS = path.join(ROOT, "content", "projects");
const TAXONOMY = path.join(ROOT, "content", "taxonomy");

const industries = new Set(
  fs
    .readFileSync(path.join(TAXONOMY, "naics-industries.csv"), "utf8")
    .replace(/^﻿/, "")
    .split(/\r?\n/)
    .slice(1)
    .filter(Boolean)
    .map((line) => {
      // last column is the industry name, possibly quoted
      const m = line.match(/,(?:"((?:[^"]|"")*)"|([^,]*))$/);
      return (m[1] ?? m[2]).replace(/""/g, '"').trim();
    })
);
const skills = new Set(
  fs
    .readFileSync(path.join(TAXONOMY, "upwork-skills.md"), "utf8")
    .split(/\r?\n/)
    .filter((l) => l.startsWith("- "))
    .map((l) => l.slice(2).trim())
);
const skillAreas = new Set(
  JSON.parse(fs.readFileSync(path.join(TAXONOMY, "skill-areas.json"), "utf8")).skillAreas.map(
    (a) => a.name
  )
);

const REQUIRED_SECTIONS = ["Overview", "The problem", "My role", "What I built", "Results"];

// Tenure check: a case study for a company in the Experience timeline
// (src/lib/data.ts) must not name a model or tool released after that job ended.
const MONTHS = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 };
function toYearMonth(s) {
  const m = s.trim().match(/^([A-Za-z]{3})[A-Za-z]*\.?\s+(\d{4})$/);
  const month = m && MONTHS[m[1].toLowerCase()];
  return month ? `${m[2]}-${String(month).padStart(2, "0")}` : null; // "Present" -> null
}
const tenureEnd = new Map(
  [
    ...fs
      .readFileSync(path.join(ROOT, "src", "lib", "data.ts"), "utf8")
      .matchAll(/company:\s*"([^"]+)"[\s\S]*?period:\s*"[^"]*?[–-]\s*([^"]+)"/g),
  ]
    .map(([, company, end]) => [company.toLowerCase(), toYearMonth(end)])
    .filter(([, end]) => end)
);

// First public release (YYYY-MM) of models and tools that are easy to misdate.
const RELEASES = [
  [/\bChatGPT\b/, "2022-11"],
  [/\bGPT-3\.5[- ]Turbo\b/i, "2023-03"],
  [/\bGPT-4(?![.\do])/i, "2023-03"], // GPT-4 and GPT-4 Turbo, not GPT-4o or GPT-4.1
  [/\bGPT-4o\b/i, "2024-05"],
  [/\bGPT-4\.1\b/i, "2025-04"],
  [/\bGPT-5/i, "2025-08"],
  [/\bgpt-realtime\b/i, "2025-08"],
  [/\bClaude 2\b/, "2023-07"],
  [/\bClaude 3\b/, "2024-03"],
  [/\bClaude 3\.5\b|\bSonnet 3\.5\b/, "2024-06"],
  [/\bClaude 3\.7\b/, "2025-02"],
  [/\bClaude 4\b|\b(?:Opus|Sonnet|Haiku) 4(?:\.\d)?\b/, "2025-05"],
  [/\bGemini\b/, "2023-12"],
  [/\bGemini 2(?:\.0)?\b/, "2024-12"],
  [/\bGemini 2\.5\b/, "2025-03"],
  [/\bGemini 3\b/, "2025-11"],
  [/\bLlama 2\b/, "2023-07"],
  [/\bLlama 3/, "2024-04"],
  [/\bMistral\b/, "2023-09"],
  [/\bQwen2\.5/, "2024-09"],
  [/\bWhisper\b/, "2022-09"],
  [/\bStable Diffusion\b/, "2022-08"],
  [/\bSDXL\b|\bStable Diffusion XL\b/, "2023-07"],
  [/\bControlNet\b/, "2023-02"],
  [/\bFLUX\b/, "2024-08"],
  [/\bSegment Anything\b/, "2023-04"],
  [/\bSAM 2\b/, "2024-07"],
  [/\bDepth Anything\b/, "2024-01"],
  [/\bMetric3D\b/, "2023-07"],
  [/\bMetric3D v2\b/, "2024-04"],
  [/\bVGGT\b/, "2025-03"],
  [/\bMask2Former\b/, "2021-12"],
  [/\bYOLOv8\b/, "2023-01"],
  [/\bYOLO11\b/, "2024-09"],
  [/\bRoomPlan\b/, "2022-06"],
  [/\bLangChain\b/, "2022-10"],
  [/\bLlamaIndex\b/, "2022-11"],
  [/\bLangSmith\b/, "2023-07"],
  [/\bLangGraph\b/, "2024-01"],
  [/\bAutoGen\b/, "2023-09"],
  [/\bCrewAI\b/, "2023-11"],
  [/\bSemantic Kernel\b/, "2023-03"],
  [/\bvLLM\b/, "2023-06"],
  [/\bfunction calling\b|\btool[- ]call/i, "2023-06"],
  [/\bAgents SDK\b/, "2025-03"],
  [/\bModel Context Protocol\b|\bMCP\b/, "2024-11"],
  [/\bMicrosoft Agent Framework\b/, "2025-10"],
  [/\bBigLaw Bench\b/, "2024-08"],
];

function stripCode(body) {
  return body.replace(/```[\s\S]*?```/g, "").replace(/`[^`\n]*`/g, "");
}

function validate(file) {
  const errors = [];
  const warnings = [];
  const raw = fs.readFileSync(path.join(PROJECTS, file), "utf8");
  let parsed;
  try {
    parsed = matter(raw);
  } catch (e) {
    return { errors: [`frontmatter does not parse: ${e.message}`], warnings };
  }
  const fm = parsed.data;
  const body = parsed.content;
  const slug = file.replace(/\.mdx?$/, "");

  for (const key of ["title", "subtitle", "slug", "summary", "role", "company", "domain", "cover"]) {
    if (typeof fm[key] !== "string" || !fm[key].trim()) errors.push(`missing ${key}`);
  }
  if (fm.slug && fm.slug !== slug) errors.push(`slug "${fm.slug}" does not match filename`);
  if (fm.summary && fm.summary.length > 260) errors.push(`summary is ${fm.summary.length} chars (max 260)`);
  if (fm.url !== undefined && fm.url !== "" && !/^https?:\/\//.test(fm.url)) errors.push(`url is not http(s)`);
  if (fm.period) warnings.push("period is set but the site hides it");

  const publicPath = (src) => path.join(ROOT, "public", src.replace(/^\//, ""));
  if (fm.cover && !fs.existsSync(publicPath(fm.cover))) errors.push(`cover not found: ${fm.cover}`);
  if (!Array.isArray(fm.gallery) || fm.gallery.length !== 5) errors.push("gallery must have 5 images");
  else {
    fm.gallery.forEach((g, i) => {
      if (!g?.src || !fs.existsSync(publicPath(g.src))) errors.push(`gallery[${i}] not found: ${g?.src}`);
      if (!g?.caption?.trim()) errors.push(`gallery[${i}] has no caption`);
    });
    if (fm.cover && fm.gallery[0]?.src !== fm.cover) warnings.push("cover is not gallery[0]");
  }

  if (!Array.isArray(fm.stack) || fm.stack.length < 5 || fm.stack.length > 14)
    errors.push(`stack must have 5-14 items (has ${fm.stack?.length ?? 0})`);

  if (!Array.isArray(fm.metrics) || fm.metrics.length < 3 || fm.metrics.length > 4)
    errors.push(`metrics must have 3-4 items (has ${fm.metrics?.length ?? 0})`);
  else
    fm.metrics.forEach((m, i) => {
      if (!m?.value || !m?.label) errors.push(`metrics[${i}] needs value and label`);
      if (String(m?.value ?? "").length > 16) errors.push(`metrics[${i}].value too long: "${m.value}"`);
      if (String(m?.label ?? "").length > 48) warnings.push(`metrics[${i}].label long: "${m.label}"`);
    });

  const checkList = (key, min, max, allowed) => {
    const list = fm[key];
    if (!Array.isArray(list) || list.length < min || list.length > max) {
      errors.push(`${key} must have ${min}-${max} items (has ${list?.length ?? 0})`);
      return;
    }
    for (const v of list) if (!allowed.has(v)) errors.push(`${key}: "${v}" is not in the taxonomy`);
    if (new Set(list).size !== list.length) errors.push(`${key} has duplicates`);
  };
  checkList("industries", 1, 3, industries);
  checkList("skillAreas", 1, 3, skillAreas);
  checkList("skills", 6, 10, skills);

  const prose = stripCode(body);
  if (/^# /m.test(prose)) errors.push("body contains an H1 (the page renders the title)");
  const html = prose.match(/<\/?[A-Za-z][A-Za-z0-9-]*[\s/>]/g);
  if (html) errors.push(`raw HTML in body: ${[...new Set(html)].slice(0, 5).join(" ")}`);
  const h2 = [...body.matchAll(/^## (.+)$/gm)].map((m) => m[1].trim());
  for (const s of REQUIRED_SECTIONS) if (!h2.includes(s)) errors.push(`missing "## ${s}" section`);
  const words = prose.split(/\s+/).filter(Boolean).length;
  if (words < 400 || words > 1200) warnings.push(`body is ${words} words (aim 500-1,000)`);
  const mermaid = (body.match(/```mermaid/g) ?? []).length;
  if (mermaid > 2) warnings.push(`${mermaid} mermaid diagrams (max 2)`);

  const end = tenureEnd.get(String(fm.company ?? "").toLowerCase());
  if (end) {
    const text = stripCode(raw);
    for (const [re, released] of RELEASES) {
      const m = text.match(re);
      if (m && released > end)
        errors.push(`"${m[0]}" came out ${released}, after the ${fm.company} job ended (${end})`);
    }
  }

  return { errors, warnings, words };
}

const only = new Set(process.argv.slice(2));
const files = fs
  .readdirSync(PROJECTS)
  .filter((f) => /\.mdx?$/.test(f))
  .filter((f) => !only.size || only.has(f.replace(/\.mdx?$/, "")));

let failed = 0;
for (const file of files) {
  const { errors, warnings, words } = validate(file);
  if (errors.length) failed++;
  const status = errors.length ? "FAIL" : warnings.length ? "warn" : "ok  ";
  console.log(`${status} ${file}${words ? ` (${words} words)` : ""}`);
  for (const e of errors) console.log(`     ✗ ${e}`);
  for (const w of warnings) console.log(`     · ${w}`);
}
console.log(`\n${files.length} files, ${failed} with errors`);
process.exitCode = failed ? 1 : 0;
