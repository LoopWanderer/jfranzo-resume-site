import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import clsx from "clsx";
import { GithubIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { Tag } from "@/components/tag";
import { MDXContent } from "@/components/mdx";
import { ProjectGallery } from "@/components/project-gallery";
import { ProjectCard } from "@/components/project-card";
import {
  getAllProjects,
  getProjectBySlug,
  getProjectSlugs,
  getRelatedProjects,
  toSummary,
} from "@/lib/projects";
import { projectsFilterHref } from "@/lib/slug";

export function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  const title = project.subtitle
    ? `${project.title} — ${project.subtitle}`
    : project.title;
  return {
    title,
    description: project.summary,
    openGraph: { title, description: project.summary, images: [project.cover] },
  };
}

function MetaLabel({ children }: { children: ReactNode }) {
  return (
    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
      {children}
    </p>
  );
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const all = getAllProjects();
  const next = all[(all.findIndex((p) => p.slug === slug) + 1) % all.length];
  const related = getRelatedProjects(project);
  const meta = [project.role, project.company, project.domain].filter(Boolean);
  const metricCols =
    project.metrics?.length === 4 ? "sm:grid-cols-4" : "sm:grid-cols-3";

  return (
    <article className="mx-auto max-w-3xl px-6 py-20">
      <Reveal>
        <Link
          href="/projects"
          className="inline-flex items-center gap-1 text-sm text-muted hover:text-accent"
        >
          <ArrowLeft size={14} />
          All projects
        </Link>

        {project.sectors.length > 0 && (
          <p className="mt-8 flex flex-wrap gap-x-3 font-mono text-xs uppercase tracking-[0.18em] text-accent">
            {project.sectors.map((s) => (
              <Link
                key={s.code}
                href={projectsFilterHref("sector", s.label)}
                className="hover:underline"
              >
                {s.label}
              </Link>
            ))}
          </p>
        )}

        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          {project.title}
        </h1>
        {project.subtitle && (
          <p className="mt-2 text-xl font-medium tracking-tight text-foreground/80">
            {project.subtitle}
          </p>
        )}
        <p className="mt-4 text-lg text-muted">{project.summary}</p>
        {/* 
        <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
          {meta.map((m, i) => (
            <span key={m} className="flex items-center gap-3">
              {i > 0 && <span aria-hidden>·</span>}
              {m}
            </span>
          ))}
        </div> */}

        {(project.url || project.links?.demo || project.links?.github) && (
          <div className="mt-5 flex flex-wrap gap-4">
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
              >
                <ExternalLink size={14} />{" "}
                {new URL(project.url).hostname.replace(/^www\./, "")}
              </a>
            )}
            {project.links?.demo && (
              <a
                href={project.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
              >
                <ExternalLink size={14} /> Live demo
              </a>
            )}
            {project.links?.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
              >
                <GithubIcon size={14} /> Source
              </a>
            )}
          </div>
        )}

        {/* <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {project.industries.length > 0 && (
            <div>
              <MetaLabel>Industries</MetaLabel>
              <div className="mt-2 flex flex-wrap gap-2">
                {project.industries.map((i) => (
                  <Tag key={i} href={projectsFilterHref("industry", i)}>
                    {i}
                  </Tag>
                ))}
              </div>
            </div>
          )}
          {project.skillAreas.length > 0 && (
            <div>
              <MetaLabel>Skill areas</MetaLabel>
              <div className="mt-2 flex flex-wrap gap-2">
                {project.skillAreas.map((a) => (
                  <Tag key={a} href={projectsFilterHref("area", a)}>
                    {a}
                  </Tag>
                ))}
              </div>
            </div>
          )}
        </div> */}
      </Reveal>

      <Reveal delay={0.05} className="mt-10">
        {project.gallery?.length ? (
          <ProjectGallery images={project.gallery} title={project.title} />
        ) : (
          <div className="relative aspect-4/3 overflow-hidden rounded-2xl border border-border">
            <Image
              src={project.cover}
              alt={project.title}
              fill
              preload
              className="object-cover"
            />
          </div>
        )}
      </Reveal>

      {project.metrics?.length > 0 && (
        <Reveal
          delay={0.1}
          className={clsx("mt-10 grid grid-cols-2 gap-4", metricCols)}
        >
          {project.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-2xl border border-border bg-card p-5 text-center"
            >
              <p className="text-gradient text-2xl font-semibold">{m.value}</p>
              <p className="mt-1 text-xs text-muted">{m.label}</p>
            </div>
          ))}
        </Reveal>
      )}

      <Reveal delay={0.12} className="mt-8">
        <MetaLabel>Stack</MetaLabel>
        <div className="mt-2 flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <Tag key={s}>{s}</Tag>
          ))}
        </div>
      </Reveal>

      <Reveal
        delay={0.15}
        className="prose prose-invert-custom mt-12 max-w-none"
      >
        <MDXContent source={project.content} format={project.format} />
      </Reveal>

      {/* {project.skills.length > 0 && (
        <div className="mt-14 rounded-2xl border border-border bg-card p-6">
          <MetaLabel>Skills demonstrated</MetaLabel>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.skills.map((s) => (
              <Tag
                key={s}
                href={projectsFilterHref("skill", s)}
                title={`More projects using ${s}`}
              >
                {s}
              </Tag>
            ))}
          </div>
        </div>
      )} */}

      {related.length > 0 && (
        <section className="mt-16 border-t border-border pt-8">
          <p className="text-xs font-mono uppercase tracking-[0.15em] text-muted">
            Related case studies
          </p>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {related.map((p) => (
              <ProjectCard key={p.slug} project={toSummary(p)} compact />
            ))}
          </div>
        </section>
      )}

      {all.length > 1 && (
        <div className="mt-12 border-t border-border pt-8">
          <p className="text-xs font-mono uppercase tracking-[0.15em] text-muted">
            Next up
          </p>
          <Link
            href={`/projects/${next.slug}`}
            className="mt-2 block text-xl font-semibold hover:text-accent"
          >
            {next.title}
            {next.subtitle && (
              <span className="font-normal text-muted"> — {next.subtitle}</span>
            )}{" "}
            →
          </Link>
        </div>
      )}
    </article>
  );
}
