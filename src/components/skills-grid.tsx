import { Fragment } from "react";
import { RevealGroup, RevealItem } from "@/components/reveal";
import { tagSkin } from "@/components/tag";
import { skillGroups } from "@/lib/data";

// Tags flow like text: one that reaches the end of a row continues on the next row,
// so rows don't end in big gaps. A tag splits only at a space, never inside a word
// (each word is kept whole, including at hyphens and slashes). The first part keeps
// only the left end of the tag and the next part only the right end, so a split tag
// still reads as one tag.
function SkillTag({ skill }: { skill: string }) {
  return (
    <span className={`${tagSkin} box-decoration-slice`}>
      {skill.split(" ").map((word, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          <span className="whitespace-nowrap">{word}</span>
        </Fragment>
      ))}
    </span>
  );
}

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
          <div className="mt-3 font-mono text-xs leading-8.5">
            {group.skills.map((skill, i) => (
              <Fragment key={skill}>
                {i > 0 && " "}
                <SkillTag skill={skill} />
              </Fragment>
            ))}
          </div>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
