import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { getIndustryIndex, type Sector } from "@/lib/taxonomy";

const PROJECTS_DIR = path.join(process.cwd(), "content", "projects");

export type ProjectMetric = { label: string; value: string };
export type GalleryImage = { src: string; caption: string };

export type ProjectFrontmatter = {
  title: string;
  subtitle?: string;
  slug: string;
  summary: string;
  url?: string;
  cover: string;
  gallery?: GalleryImage[];
  role: string;
  company: string;
  domain?: string;
  /** Not displayed on the site. */
  period?: string;
  stack: string[];
  metrics: ProjectMetric[];
  /** Exact NAICS industry names from content/taxonomy/naics-industries.csv, primary first. */
  industries?: string[];
  /** Umbrella skills from content/taxonomy/skill-areas.json, primary first. */
  skillAreas?: string[];
  /** Exact skill names from content/taxonomy/upwork-skills.md, primary first. */
  skills?: string[];
  links?: { demo?: string; github?: string; writeup?: string };
  featured?: boolean;
  order?: number;
};

/** Everything a card or the projects explorer needs — no article body. */
export type ProjectSummary = Omit<ProjectFrontmatter, "industries" | "skillAreas" | "skills"> & {
  industries: string[];
  skillAreas: string[];
  skills: string[];
  /** Unique NAICS sectors of `industries`, in the same order. */
  sectors: Sector[];
  /** Sector label of each entry in `industries` (same index). */
  industrySectors: string[];
};

export type Project = ProjectSummary & { content: string; format: "md" | "mdx" };

function readProjectFile(filename: string): Project {
  const raw = fs.readFileSync(path.join(PROJECTS_DIR, filename), "utf8");
  const { data, content } = matter(raw);
  const fm = data as ProjectFrontmatter;
  const index = getIndustryIndex();

  const industries = fm.industries ?? [];
  const sectors: Sector[] = [];
  const industrySectors: string[] = [];
  for (const name of industries) {
    const industry = index.get(name);
    if (!industry) {
      throw new Error(`${filename}: unknown industry "${name}" (see content/taxonomy/naics-industries.csv)`);
    }
    industrySectors.push(industry.sector.label);
    if (!sectors.some((s) => s.code === industry.sector.code)) sectors.push(industry.sector);
  }

  return {
    ...fm,
    industries,
    skillAreas: fm.skillAreas ?? [],
    skills: fm.skills ?? [],
    sectors,
    industrySectors,
    content,
    format: filename.endsWith(".mdx") ? "mdx" : "md",
  };
}

/** Featured projects first (by `order`), then everything else A–Z. */
function compareProjects(a: Project, b: Project) {
  if (!!a.featured !== !!b.featured) return a.featured ? -1 : 1;
  const byOrder = (a.order ?? 999) - (b.order ?? 999);
  return byOrder || a.title.localeCompare(b.title);
}

export function getAllProjects(): Project[] {
  if (!fs.existsSync(PROJECTS_DIR)) return [];
  return fs
    .readdirSync(PROJECTS_DIR)
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"))
    .map(readProjectFile)
    .sort(compareProjects);
}

export function getFeaturedProjects(limit = 6): Project[] {
  const all = getAllProjects();
  const featured = all.filter((p) => p.featured);
  return (featured.length ? featured : all).slice(0, limit);
}

export function toSummary(project: Project): ProjectSummary {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { content, format, ...summary } = project;
  return summary;
}

export function getProjectSlugs(): string[] {
  return getAllProjects().map((p) => p.slug);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getAllProjects().find((p) => p.slug === slug);
}

/** Projects sharing the most sectors and skill areas with `project`. */
export function getRelatedProjects(project: Project, limit = 3): Project[] {
  const sectorCodes = new Set(project.sectors.map((s) => s.code));
  const areas = new Set(project.skillAreas);
  return getAllProjects()
    .filter((p) => p.slug !== project.slug)
    .map((p) => ({
      p,
      score:
        p.sectors.filter((s) => sectorCodes.has(s.code)).length * 3 +
        p.skillAreas.filter((a) => areas.has(a)).length * 2 +
        p.skills.filter((s) => project.skills.includes(s)).length,
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || a.p.title.localeCompare(b.p.title))
    .slice(0, limit)
    .map(({ p }) => p);
}
