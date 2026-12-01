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
    <div className="mx-auto max-w-5xl px-6 py-20">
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
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            About
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            {personal.name}
          </h1>
          <p className="mt-4 text-muted">{personal.location}</p>
        </div>
      </Reveal>

      <Reveal
        delay={0.05}
        className="prose prose-invert-custom mt-12 max-w-none text-foreground/90"
      >
        <p>
          Senior AI Engineer with 8+ years of experience building production
          software across AI, machine learning, cloud platforms, and modern web
          applications.
        </p>
        <p>
          I take AI products from research and prototype to production, covering
          architecture, development, deployment, and continuous improvement.
          I&rsquo;ve delivered 40 production AI projects across industries
          including property, legal, lending, healthcare, retail, and media.
        </p>
        <p>
          My core expertise is generative AI and LLM applications: AI agents and
          multi-agent workflows, retrieval-augmented generation (RAG),
          fine-tuning, and conversational and voice AI. I also build computer
          vision, NLP, deep learning, recommendation, and forecasting systems,
          along with the MLOps/LLMOps that keeps them reliable in production:
          evaluation, model serving, monitoring, and guardrails.
        </p>
        <p>
          I have a strong full-stack background with Python,
          JavaScript/TypeScript, React, Next.js, Node.js, the MERN stack, REST
          APIs, SQL/NoSQL, Kafka, and cloud-native architectures on AWS, Azure,
          and GCP. I work across frontend, backend, AI pipelines,
          infrastructure, and model serving to deliver products end to end.
        </p>
        <p>
          I use AI-assisted development tools such as Claude Code, Cursor, and
          UX Pilot to speed up development, debugging, prototyping, and
          documentation, while holding a high bar for architecture, security,
          testing, performance, and reliability.
        </p>
        <p>
          My approach combines technical depth with business understanding. I
          build scalable, maintainable systems that solve real user and
          operational problems, and I deliver them iteratively, with clear
          communication, practical documentation, and measurable results.
        </p>
        <p>
          <strong>Goal:</strong> build useful AI products quickly, engineer them
          properly, and make sure they scale reliably.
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
