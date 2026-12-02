# jfranzo.us — Portfolio Site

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
  any time the resume content changes. The URL comes from `personal.resumePdf`;
  the name the Download button saves it under,
  `James-Franzo-Resume (Senior AI Engineer, Remote or Pensacola FL).pdf`, comes
  from `resumeDownloadName`, built from your name, title and location.

## Contact form

The site is fully static, so the form has no server to send mail from: it opens
the visitor's email app with their message filled in, addressed to
`personal.email`.

## Deploying (GitHub Pages)

`next.config.ts` sets `output: "export"`, so `npm run build` writes a static
site to `out/`. `.github/workflows/deploy.yml` builds it and publishes it to
GitHub Pages on every push to `main`.

Because the export has no server, the site can't use `headers()`,
`redirects()`, route handlers that read the request, server actions, or
`next/image` optimization (images are served as-is). Metadata routes such as
`robots.ts` and `sitemap.ts` need `export const dynamic = "force-static"`.

One-time setup:

1. Repo → Settings → Pages → **Source: GitHub Actions**. On a free GitHub plan
   the repo must be public.
2. Account Settings → Pages → **Add a verified domain** (`jfranzo.us`), and add
   the `_github-pages-challenge-…` TXT record it shows at the DNS host.
3. DNS for `jfranzo.us` (delete the registrar's default parking records first):

   | Type  | Host  | Value                                                                      |
   | ----- | ----- | -------------------------------------------------------------------------- |
   | A     | apex  | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` |
   | AAAA  | apex  | `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153` |
   | CNAME | `www` | `loopwanderer.github.io`                                                   |

4. Repo → Settings → Pages → **Custom domain**: `jfranzo.us`, save, wait for
   the DNS check to pass, then tick **Enforce HTTPS** (the certificate can
   take up to an hour).

The repo is named `loopwanderer.github.io` (a GitHub user site), so it is
served from the domain root; `loopwanderer.github.io` and `www.jfranzo.us`
both redirect to `jfranzo.us`. The export expects the domain root: renaming
the repo to anything else would serve it from a subpath, where it loads
without styles.
