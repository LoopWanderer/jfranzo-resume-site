"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { X } from "lucide-react";
import { ProjectCard } from "@/components/project-card";
import { slugify } from "@/lib/slug";
import type { ProjectSummary } from "@/lib/projects";

type Facet = "sector" | "industry" | "area" | "skill";
type Selection = Record<Facet, string[]>;
type Group = { id: string; title: string; description: string; projects: ProjectSummary[] };

const FACETS: Facet[] = ["sector", "industry", "area", "skill"];

/** Slugs a project carries for each facet. */
function facetValues(p: ProjectSummary, facet: Facet): string[] {
  switch (facet) {
    case "sector":
      return p.sectors.map((s) => slugify(s.label));
    case "industry":
      return p.industries.map(slugify);
    case "area":
      return p.skillAreas.map(slugify);
    case "skill":
      return p.skills.map(slugify);
  }
}

/** OR within a facet, AND across facets. */
function matches(p: ProjectSummary, sel: Selection) {
  return FACETS.every((facet) => {
    if (sel[facet].length === 0) return true;
    const values = facetValues(p, facet);
    return sel[facet].some((v) => values.includes(v));
  });
}

/** Rewrites the query string in place; Next.js syncs useSearchParams with it. */
function updateUrl(mutate: (params: URLSearchParams) => void) {
  const params = new URLSearchParams(window.location.search);
  mutate(params);
  const qs = params.toString();
  window.history.replaceState(null, "", qs ? `?${qs}` : window.location.pathname);
}

/**
 * The projects list, grouped by industry. The page has no filter controls;
 * filters arrive only through the tag links on case study pages
 * (`/projects?skill=langgraph`), and a one-line notice then shows them.
 */
export function ProjectExplorer({ projects }: { projects: ProjectSummary[] }) {
  const searchParams = useSearchParams();
  const sel: Selection = useMemo(
    () => ({
      sector: searchParams.getAll("sector"),
      industry: searchParams.getAll("industry"),
      area: searchParams.getAll("area"),
      skill: searchParams.getAll("skill"),
    }),
    [searchParams]
  );

  // Display names for every slug in the URL.
  const labels = useMemo(() => {
    const map = new Map<string, string>();
    for (const p of projects) {
      p.sectors.forEach((s) => map.set(`sector:${slugify(s.label)}`, s.label));
      p.industries.forEach((i) => map.set(`industry:${slugify(i)}`, i));
      p.skillAreas.forEach((a) => map.set(`area:${slugify(a)}`, a));
      p.skills.forEach((s) => map.set(`skill:${slugify(s)}`, s));
    }
    return map;
  }, [projects]);

  const active = FACETS.flatMap((facet) => sel[facet].map((slug) => ({ facet, slug })));
  if (active.length === 0) return <ProjectGroups projects={projects} />;

  const filtered = projects.filter((p) => matches(p, sel));

  function remove(facet: Facet, slug: string) {
    updateUrl((params) => {
      const rest = params.getAll(facet).filter((v) => v !== slug);
      params.delete(facet);
      rest.forEach((v) => params.append(facet, v));
    });
  }

  function clearAll() {
    updateUrl((params) => FACETS.forEach((f) => params.delete(f)));
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 text-sm" aria-live="polite">
        <span className="text-muted">
          <span className="font-medium text-foreground">{filtered.length}</span> of {projects.length}{" "}
          projects · filtered by
        </span>
        {active.map(({ facet, slug }) => {
          const label = labels.get(`${facet}:${slug}`) ?? slug;
          return (
            <button
              key={`${facet}:${slug}`}
              type="button"
              onClick={() => remove(facet, slug)}
              className="inline-flex items-center gap-1 rounded-full border border-accent/50 bg-accent/10 px-3 py-1 text-xs text-accent hover:bg-accent/20"
              aria-label={`Remove filter ${label}`}
            >
              {label}
              <X size={12} />
            </button>
          );
        })}
        <button
          type="button"
          onClick={clearAll}
          className="text-xs font-medium text-muted underline-offset-4 hover:text-accent hover:underline"
        >
          Show all projects
        </button>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-border p-12 text-center">
          <p className="font-medium">No projects match these filters.</p>
          <button
            type="button"
            onClick={clearAll}
            className="mt-3 text-sm font-medium text-accent hover:underline"
          >
            Show all projects
          </button>
        </div>
      ) : (
        <div className="mt-10">
          <ProjectGroups projects={filtered} />
        </div>
      )}
    </div>
  );
}

/**
 * One section per industry sector, each project once under its primary (first)
 * sector. Sections are ordered by size; cards inside a section A–Z. No hooks,
 * so the server renders it too, as the page's Suspense fallback.
 */
export function ProjectGroups({ projects }: { projects: ProjectSummary[] }) {
  return (
    <div className="space-y-16">
      {buildGroups(projects).map((g) => (
        <section key={g.id}>
          <div className="mb-6 border-b border-border pb-3">
            <h2 className="flex items-baseline gap-3 text-xl font-semibold tracking-tight">
              {g.title}
              <span className="font-mono text-xs font-normal text-muted">
                {g.projects.length} {g.projects.length === 1 ? "project" : "projects"}
              </span>
            </h2>
            {g.description && <p className="mt-1 text-sm text-muted">{g.description}</p>}
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {g.projects.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

function buildGroups(projects: ProjectSummary[]): Group[] {
  const buckets = new Map<string, Group>();
  for (const p of projects) {
    const title = p.sectors[0]?.label ?? "Other";
    const id = slugify(title);
    if (!buckets.has(id)) buckets.set(id, { id, title, description: "", projects: [] });
    buckets.get(id)!.projects.push(p);
  }
  const groups = [...buckets.values()];
  for (const g of groups) {
    g.projects.sort((a, b) => a.title.localeCompare(b.title));
    // the specific NAICS industries represented in this sector
    const names = new Set(
      g.projects.flatMap((p) =>
        p.industries.filter((_, i) => slugify(p.industrySectors[i] ?? "") === g.id)
      )
    );
    g.description = [...names].sort().join(" · ");
  }
  return groups.sort(
    (a, b) => b.projects.length - a.projects.length || a.title.localeCompare(b.title)
  );
}
