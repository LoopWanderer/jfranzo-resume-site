# jfranzo.com — Portfolio Site

Next.js 16 · TypeScript · Tailwind CSS v4 · Framer Motion · MDX

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> `dev`/`build` are pinned to `--webpack` in `package.json` — Turbopack's persistent
> cache hits a Windows file-lock error on this machine/drive. Safe to try dropping
> the flag later if you move to a different machine or Turbopack fixes it.

## Editing content

- **Resume data / experience / skills** — `src/lib/data.ts`. One file, plain
  objects, no build step needed to see changes.
- **Case studies** — `content/projects/<slug>.md`, one shortened case study per
  project (frontmatter + plain Markdown; `.md` is rendered as CommonMark + GFM,
  so `<` and `{` in prose are safe). `content/projects/aloan.md` is the
  reference for structure and frontmatter. Images live in
  `public/images/projects/<slug>/` (`1-cover.webp` … `5-*.webp`).
  - **Taxonomy** — `content/taxonomy/`: `naics-industries.csv` (the 200 typical
    US industries; `industries` must use its names exactly),
    `skill-areas.json` (the 12 umbrella skills; `skillAreas` must use them) and
    `upwork-skills.md` (the full skill list; `skills` must use its names
    exactly).
  - **Adding a portfolio** — add the folder → slug pair to
    `scripts/portfolio-sources.json`, run
    `node scripts/import-portfolio-images.mjs` (reads `../Portfolios`
    read-only, writes WebP images), write `content/projects/<slug>.md`, then
    run `node scripts/validate-case-studies.mjs` until it reports 0 errors.
  - **Featured** — `featured: true` (+ optional `order`) puts a project on the
    home page (first 6) and first in "Next up" order.
  - `/projects` groups projects by their first industry's sector. The tags on
    each case study page link to a filtered list (e.g.
    `/projects?area=computer-vision`, `?skill=langgraph`), which shows the
    active filters with a "Show all projects" link.
- **Blog posts** — `content/blog/*.mdx`. Copy the frontmatter of an existing
  post (`title`, `slug`, `excerpt`, `date`, `tags`, `cover`, `draft`) and set
  `draft: false` when ready to publish (draft posts render at their URL but
  are hidden from `/blog` and the sitemap). Post images live in
  `public/images/blog/<slug>/` (WebP); embed them with
  `<Figure src="..." width="1200" height="800" alt="..." caption="..." />`,
  which links to the full-size file. Pass every prop as a plain string:
  next-mdx-remote strips `{…}` expressions from MDX. `cover` becomes the post's
  social preview image.
- **Resume PDF** — `public/James-Franzo-Resume.pdf` is built from the same data
  as the site (`src/lib/data.ts`) by `npm run resume:pdf`, which prints it with
  a local Chrome, Edge or Chromium (set `CHROME_PATH` to pick one). Re-run it
  any time the resume content changes. The URL comes from `personal.resumePdf`
  (the old `/resume.pdf` redirects to it); the name it is saved under,
  `James-Franzo-Resume (Senior AI Engineer, Remote or Pensacola FL).pdf`, comes
  from `resumeDownloadName`, built from your name, title and location.

## Contact form

`src/app/api/contact/route.ts` sends through [Resend](https://resend.com) if
`RESEND_API_KEY` is set (`.env.local`, and in your host's env vars for
production). Without a key, the form falls back to opening the visitor's email
client with the message pre-filled — so it works with zero setup, just less
seamlessly.

```bash
RESEND_API_KEY=...
RESEND_FROM_EMAIL="Portfolio <you@yourdomain.com>"   # optional, needs a verified Resend domain
```

## Deploying

Built for [Vercel](https://vercel.com/new): import the repo, point the
`jfranzo.com` domain at it in Project Settings → Domains, add the `RESEND_*`
env vars, deploy.
