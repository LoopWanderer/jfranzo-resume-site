import { RevealGroup, RevealItem } from "@/components/reveal";
import { Tag } from "@/components/tag";
import { skillGroups } from "@/lib/data";

export function SkillsGrid() {
  return (
    <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {skillGroups.map((group) => (
        <RevealItem
          key={group.category}
          className="rounded-2xl border border-border bg-card p-6"
        >
          <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-accent">
            {group.category}
          </h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {group.skills.map((skill) => (
              <Tag key={skill}>{skill}</Tag>
            ))}
          </div>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
