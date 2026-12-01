// Builds the resume PDF (public/ + personal.resumePdf) from src/lib/data.ts,
// so the downloadable resume always matches the site. Renders HTML and prints
// it with headless Chrome (or Edge/Chromium); set CHROME_PATH to use a
// specific browser.
//
// Layout: a navy header band, a shaded sidebar (skills, education) and a main
// column (summary, experience).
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

// Real spaces keep the text wrappable and readable by applicant tracking
// systems; the non-breaking one stops a line from starting with the dot.
const SEP = `&nbsp;<span class="sep">·</span> `;
const linkedinLabel = personal.linkedin.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

const contact = [
  esc(personal.location),
  `<a href="mailto:${esc(personal.email)}">${esc(personal.email)}</a>`,
  esc(personal.phone),
  `<a href="${esc(personal.linkedin)}">${esc(linkedinLabel)}</a>`,
  `<a href="https://${esc(personal.domain)}">${esc(personal.domain)}</a>`,
].join(SEP);

const skills = skillGroups
  .map(
    (g) => `<div class="group">
        <h3>${esc(g.category)}</h3>
        <p>${g.skills.map(esc).join(SEP)}</p>
      </div>`,
  )
  .join("\n      ");

const schools = education
  .map(
    (e) => `<div class="school">
        <p class="degree">${esc(e.degree)}</p>
        <p>${esc(e.school)}${SEP}<span class="meta">${esc(e.period)}</span></p>
      </div>`,
  )
  .join("\n      ");

const jobs = experience
  .map(
    (job) => `<div class="job">
        <div class="job-head">
          <p><span class="role">${esc(job.role)}</span>${SEP}<span class="company">${esc(job.company)}</span></p>
          <p class="meta">${esc(job.period)}${SEP}${esc(job.location)}</p>
        </div>
        <ul>
          ${job.highlights.map((h) => `<li>${esc(h)}</li>`).join("\n          ")}
        </ul>
      </div>`,
  )
  .join("\n      ");

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${esc(personal.name)} – Resume</title>
<style>
  :root {
    --band: #1f2b4b;
    --navy: #1f3864;
    --ink: #1c1c1c;
    --muted: #595f6b;
    --panel: #e9edf4;
  }
  @page { size: Letter; margin: 0.3in 0.4in; }
  * {
    box-sizing: border-box; margin: 0; padding: 0;
    -webkit-print-color-adjust: exact; print-color-adjust: exact;
  }
  body {
    font-family: Calibri, Carlito, "Segoe UI", Arial, sans-serif;
    font-size: 10pt; line-height: 1.26; color: var(--ink);
  }
  a { color: inherit; text-decoration: none; }
  .nb { white-space: nowrap; }
  .sep { margin: 0 0.12em; }

  header { background: var(--band); color: #fff; text-align: center; padding: 8pt 14pt 7pt; }
  h1 {
    font-size: 20pt; font-weight: 700; line-height: 1.15;
    letter-spacing: 0.3em; padding-left: 0.3em; /* balance the trailing letter-spacing */
    text-transform: uppercase;
  }
  .headline { font-size: 11pt; color: #e2e7f0; margin-top: 2pt; }
  .contact { font-size: 8.5pt; color: #a8b3c8; margin-top: 2pt; }

  .cols { display: grid; grid-template-columns: 2.45in 1fr; column-gap: 0.2in; margin-top: 0.13in; }
  aside { background: var(--panel); padding: 8pt 9pt 8pt; font-size: 9pt; line-height: 1.17; }

  h2 {
    font-size: 10pt; font-weight: 700; letter-spacing: 0.3em; text-transform: uppercase;
    color: var(--navy); border-bottom: 1.5pt solid var(--navy);
    padding-bottom: 1.5pt; margin-bottom: 5pt; break-after: avoid;
  }
  section + section { margin-top: 11pt; }

  .group { margin-bottom: 3pt; break-inside: avoid; }
  .group h3 { font-size: 9.5pt; font-weight: 700; color: var(--navy); }
  .group p { color: var(--muted); }
  .degree { font-weight: 700; color: var(--navy); }
  .meta { font-style: italic; color: var(--muted); }

  .job + .job { margin-top: 8pt; }
  .job-head { break-after: avoid; }
  .role { font-weight: 700; color: var(--navy); }
  .company { font-weight: 700; }
  .job-head .sep { color: var(--muted); }
  ul { list-style: none; margin-top: 2pt; }
  li { position: relative; padding-left: 9pt; margin-top: 1.5pt; break-inside: avoid; }
  li::before { content: "•"; position: absolute; left: 0; font-weight: 700; }
</style>
</head>
<body>
  <header>
    <h1>${esc(personal.name)}</h1>
    <p class="headline">${esc(personal.title)}&nbsp;<span class="sep">|</span> ${esc(personal.tagline)}</p>
    <p class="contact">${contact}</p>
  </header>

  <div class="cols">
    <aside>
      <section>
      <h2>Skills</h2>
      ${skills}
      </section>
      <section>
      <h2>Education</h2>
      ${schools}
      </section>
    </aside>

    <main>
      <section>
      <h2>Summary</h2>
      <p>${esc(personal.summary)}</p>
      </section>
      <section>
      <h2>Experience</h2>
      ${jobs}
      </section>
    </main>
  </div>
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

const pages = Number(fs.readFileSync(OUT, "latin1").match(/\/Type\s*\/Pages\b[^>]*?\/Count\s+(\d+)/)?.[1]);
console.log(`wrote ${path.relative(ROOT, OUT)} (${fs.statSync(OUT).size} bytes, ${pages || "?"} page(s))`);
if (pages > 1) {
  console.warn("warning: the resume no longer fits on one page; trim content or tighten the layout.");
}
