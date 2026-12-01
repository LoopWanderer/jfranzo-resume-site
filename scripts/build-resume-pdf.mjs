// Builds the resume PDF (public/ + personal.resumePdf) from src/lib/data.ts,
// so the downloadable resume always matches the site. Renders HTML and prints it with headless Chrome
// (or Edge/Chromium); set CHROME_PATH to use a specific browser.
//
// Usage: npm run resume:pdf

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { personal, skillGroups, experience, education } from "../src/lib/data.ts";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "public", personal.resumePdf.replace(/^\//, ""));

const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    // Keep number ranges such as "90–95%" on one line.
    .replace(/\d[\d.,]*–\d[\d.,]*%?/g, (m) => `<span class="nb">${m}</span>`);

const linkedinLabel = personal.linkedin.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${esc(personal.name)} – Resume</title>
<style>
  @page { size: Letter; margin: 0.5in 0.6in; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: Helvetica, Arial, sans-serif; font-size: 9.5pt; line-height: 1.38; color: #1a1a1a; }
  a { color: inherit; text-decoration: none; }
  h1 { font-size: 21pt; letter-spacing: 0.05em; text-transform: uppercase; }
  .title { font-size: 12pt; font-weight: 700; margin-top: 2pt; }
  .muted { color: #4a4a4a; }
  .tagline { margin-top: 3pt; }
  .contact { margin-top: 2pt; }
  h2 { font-size: 10pt; letter-spacing: 0.14em; text-transform: uppercase; border-bottom: 0.75pt solid #9a9a9a; padding-bottom: 2pt; margin: 13pt 0 6pt; }
  .skills p { margin-bottom: 2.5pt; }
  .job { margin-bottom: 10pt; break-inside: avoid; }
  .row { display: flex; justify-content: space-between; gap: 12pt; }
  .role { font-weight: 700; }
  .period, .nb { white-space: nowrap; }
  ul { margin: 4pt 0 0 13pt; }
  li { margin-bottom: 2.5pt; padding-left: 2pt; }
</style>
</head>
<body>
  <header>
    <h1>${esc(personal.name)}</h1>
    <p class="title">${esc(personal.title)}</p>
    <p class="tagline muted">${esc(personal.tagline)}</p>
    <p class="contact muted">${[
      esc(personal.location),
      `<a href="mailto:${esc(personal.email)}">${esc(personal.email)}</a>`,
      esc(personal.phone),
      `<a href="${esc(personal.linkedin)}">${esc(linkedinLabel)}</a>`,
      `<a href="https://${esc(personal.domain)}">${esc(personal.domain)}</a>`,
    ].join(" · ")}</p>
  </header>

  <h2>Summary</h2>
  <p>${esc(personal.summary)}</p>

  <h2>Skills</h2>
  <div class="skills">
    ${skillGroups
      .map((g) => `<p><b>${esc(g.category)}:</b> ${g.skills.map(esc).join(" · ")}</p>`)
      .join("\n    ")}
  </div>

  <h2>Experience</h2>
  ${experience
    .map(
      (job) => `<section class="job">
    <div class="row"><span><span class="role">${esc(job.role)}</span> · ${esc(job.company)}</span><span class="period muted">${esc(job.period)}</span></div>
    <p class="muted">${esc(job.location)}</p>
    <ul>
      ${job.highlights.map((h) => `<li>${esc(h)}</li>`).join("\n      ")}
    </ul>
  </section>`,
    )
    .join("\n  ")}

  <h2>Education</h2>
  ${education
    .map(
      (e) => `<div class="row"><span><span class="role">${esc(e.degree)}</span> · ${esc(e.school)}</span><span class="period muted">${esc(e.period)}</span></div>`,
    )
    .join("\n  ")}
</body>
</html>
`;

function findBrowser() {
  const candidates = [
    process.env.CHROME_PATH,
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
  ].filter(Boolean);
  const found = candidates.find((p) => fs.existsSync(p));
  if (!found) {
    console.error("No Chrome, Edge or Chromium found. Set CHROME_PATH to a Chromium-based browser.");
    process.exit(1);
  }
  return found;
}

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "resume-pdf-"));
const htmlPath = path.join(tmp, "resume.html");
fs.writeFileSync(htmlPath, html);

try {
  execFileSync(
    findBrowser(),
    [
      "--headless=new",
      "--disable-gpu",
      "--no-first-run",
      `--user-data-dir=${path.join(tmp, "profile")}`,
      "--no-pdf-header-footer",
      `--print-to-pdf=${OUT}`,
      pathToFileURL(htmlPath).href,
    ],
    { stdio: "pipe", timeout: 60_000 },
  );
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}

console.log(`wrote ${path.relative(ROOT, OUT)} (${fs.statSync(OUT).size} bytes)`);
