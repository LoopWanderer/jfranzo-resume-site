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
- **Case studies** — `content/projects/*.mdx`. Duplicate
  `multi-agent-llmops-platform.mdx` for each real project (it has an in-file
  comment with the steps), drop a real screenshot in
  `public/images/projects/`, and point `cover` at it.
- **Blog posts** — `content/blog/*.mdx`. Duplicate `welcome-to-the-blog.mdx`,
  set `draft: false` when ready to publish (draft posts render at their URL but
  are hidden from `/blog` and the sitemap).
- **Resume PDF** — `public/resume.pdf` is a generated placeholder built from the
  same data as the site. Regenerate it (or replace it with a designed PDF) any
  time the resume content changes.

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
