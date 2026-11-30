import type { Metadata } from "next";
import { Suspense } from "react";
import { SectionHeading } from "@/components/section-heading";
import { ProjectExplorer, ProjectGroups } from "@/components/project-explorer";
import { getAllProjects, toSummary } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Case studies from production Generative AI, Agentic AI, Voice AI and Computer Vision systems, grouped by industry.",
};

export default function ProjectsPage() {
  const projects = getAllProjects().map(toSummary);
  const sectorCount = new Set(projects.flatMap((p) => p.sectors.map((s) => s.code))).size;

  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <SectionHeading
        eyebrow="Case Studies"
        title="Selected projects"
        description={`${projects.length} production AI systems across ${sectorCount} industries.`}
      />
      <div className="mt-12">
        {/* useSearchParams needs a Suspense boundary; the fallback is the same
            grouped list rendered on the server, so the page has content without
            JavaScript and doesn't shift on hydration. */}
        <Suspense fallback={<ProjectGroups projects={projects} />}>
          <ProjectExplorer projects={projects} />
        </Suspense>
      </div>
    </div>
  );
}
