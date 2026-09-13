import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { SkillsGrid } from "@/components/skills-grid";
import { personal, education } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description: `About ${personal.name}, ${personal.title} based in ${personal.location}.`,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-20">
      <Reveal className="flex flex-col items-center gap-8 text-center sm:flex-row sm:items-start sm:text-left">
        <div className="glow-border relative size-28 shrink-0 overflow-hidden rounded-2xl border border-border bg-card">
          <Image
            src="/images/avatar.jpg"
            alt={personal.name}
            fill
            sizes="7rem"
            className="object-cover"
          />
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">About</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            The short version, and the long one
          </h1>
          <p className="mt-4 text-muted">{personal.location}</p>
        </div>
      </Reveal>

      <Reveal delay={0.05} className="prose prose-invert-custom mt-12 max-w-none text-foreground/90">
        <p>
          I&rsquo;m a Senior AI Engineer with 8+ years spent moving deep learning out of
          notebooks and into production — first in computer vision, then in the
          document-heavy world of legal AI, and now leading agentic AI and LLMOps work
          for enterprise clients.
        </p>
        <p>
          It started at <strong>Hover</strong>, building the CV pipelines that turn a
          handful of smartphone photos into an accurate 3D model of a house — semantic
          segmentation, HDR fusion, 3D reconstruction, and later diffusion-based image
          enhancement, all running at real production volume where accuracy and
          inference cost both mattered.
        </p>
        <p>
          At <strong>Harvey</strong>, the problem shifted from pixels to paragraphs:
          building RAG pipelines that could ground legal AI in real source documents —
          contracts, case law, scanned filings — reliably enough for legal
          professionals to actually trust the output. That&rsquo;s where I got serious
          about the unglamorous parts of RAG: chunking strategy, re-ranking, and
          measuring hallucination rate like it&rsquo;s a production metric, because it is.
        </p>
        <p>
          Now at <strong>Belitsoft</strong>, I&rsquo;m leading agentic AI and LLMOps
          initiatives — architecting multi-agent systems that plan, use tools, and
          complete real work autonomously, backed by the eval, observability, and
          guardrail infrastructure that makes autonomy safe to ship to enterprise
          clients.
        </p>
        <p>
          Across all three, the throughline is the same: I care less about a model
          being clever in a demo and more about a system being correct, observable, and
          fast enough to trust in production. I also build the full stack around the
          model — APIs, pipelines, and the frontends people actually use — because an
          AI system nobody can operate isn&rsquo;t a product yet.
        </p>
        <p>
          Outside of work, I&rsquo;m usually still building — this site included, which
          leans on the same stack (Next.js, TypeScript, a bit of animation) I&rsquo;d use
          for a client&rsquo;s product.
        </p>
      </Reveal>

      <div className="mt-16">
        <SectionHeading eyebrow="Toolbox" title="Skills &amp; Stack" />
        <div className="mt-8">
          <SkillsGrid />
        </div>
      </div>

      <Reveal className="mt-16 rounded-2xl border border-border bg-card p-6">
        <p className="font-mono text-xs uppercase tracking-[0.15em] text-accent">
          Education
        </p>
        {education.map((e) => (
          <div key={e.degree} className="mt-3">
            <p className="font-semibold">{e.degree}</p>
            <p className="text-sm text-muted">
              {e.school} · {e.period}
            </p>
          </div>
        ))}
      </Reveal>
    </div>
  );
}
