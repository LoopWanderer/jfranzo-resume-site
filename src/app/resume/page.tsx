import type { Metadata } from "next";
import { Download } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Timeline } from "@/components/timeline";
import { SkillsGrid } from "@/components/skills-grid";
import { personal, education, resumeDownloadName } from "@/lib/data";

export const metadata: Metadata = {
  title: "Resume",
  description: `Download or view ${personal.name}'s resume.`,
};

export default function ResumePage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-20">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          eyebrow="Resume"
          title={personal.name}
          description={personal.tagline}
        />
        <a
          href={personal.resumePdf}
          download={resumeDownloadName}
          className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-transform hover:scale-[1.03]"
        >
          <Download size={16} />
          Download PDF
        </a>
      </div>

      <Reveal className="mt-10 text-muted">{personal.summary}</Reveal>

      <div className="mt-14">
        <p className="font-mono text-xs uppercase tracking-[0.15em] text-accent">
          Skills
        </p>
        <div className="mt-6">
          <SkillsGrid />
        </div>
      </div>

      <div className="mt-16">
        <p className="font-mono text-xs uppercase tracking-[0.15em] text-accent">
          Experience
        </p>
        <div className="mt-6">
          <Timeline />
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
