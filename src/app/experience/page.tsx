import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { Timeline } from "@/components/timeline";
import { personal } from "@/lib/data";

export const metadata: Metadata = {
  title: "Experience",
  description: `${personal.name}'s professional experience across Belitsoft, Harvey, and Hover.`,
};

export default function ExperiencePage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-20">
      <SectionHeading
        eyebrow="Career"
        title="Where I've built AI systems"
        description="Eight years, three companies, one thread: research that ships."
      />
      <div className="mt-14">
        <Timeline />
      </div>
    </div>
  );
}
