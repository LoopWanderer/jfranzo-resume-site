import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const PROJECTS_DIR = path.join(process.cwd(), "content", "projects");

export type ProjectMetric = { label: string; value: string };

export type ProjectFrontmatter = {
  title: string;
  slug: string;
  summary: string;
  cover: string;
  role: string;
  company: string;
  period: string;
  stack: string[];
  metrics: ProjectMetric[];
  links?: { demo?: string; github?: string; writeup?: string };
  featured?: boolean;
  order?: number;
  audiences?: string[];
};

export type Project = ProjectFrontmatter & { content: string };

function readProjectFile(filename: string): Project {
  const raw = fs.readFileSync(path.join(PROJECTS_DIR, filename), "utf8");
  const { data, content } = matter(raw);
  return { ...(data as ProjectFrontmatter), content };
}

export function getAllProjects(): Project[] {
  if (!fs.existsSync(PROJECTS_DIR)) return [];
  return fs
    .readdirSync(PROJECTS_DIR)
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"))
    .map(readProjectFile)
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
}

export function getProjectSlugs(): string[] {
  return getAllProjects().map((p) => p.slug);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getAllProjects().find((p) => p.slug === slug);
}
