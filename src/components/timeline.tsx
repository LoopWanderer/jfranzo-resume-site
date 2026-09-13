import { Reveal } from "@/components/reveal";
import { Tag } from "@/components/tag";
import { experience } from "@/lib/data";

export function Timeline() {
  return (
    <div className="relative">
      <div className="absolute left-[7px] top-2 bottom-2 w-px bg-border sm:left-[9px]" />
      <div className="space-y-12">
        {experience.map((job, i) => (
          <Reveal key={job.company} delay={i * 0.05} className="relative pl-8 sm:pl-10">
            <span className="absolute left-0 top-1.5 flex size-4 items-center justify-center rounded-full border-2 border-accent bg-background sm:size-5">
              <span className="size-1.5 rounded-full bg-accent" />
            </span>

            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg font-semibold">{job.role}</h3>
                <span className="font-mono text-xs text-muted">{job.period}</span>
              </div>
              <p className="mt-1 text-sm text-accent">{job.company}</p>
              <p className="text-xs text-muted">{job.location}</p>
              <p className="mt-4 text-sm text-muted">{job.summary}</p>

              <ul className="mt-4 space-y-2">
                {job.highlights.map((h) => (
                  <li key={h} className="flex gap-2 text-sm">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
                    <span className="text-foreground/90">{h}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap gap-2">
                {job.stack.map((s) => (
                  <Tag key={s}>{s}</Tag>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
