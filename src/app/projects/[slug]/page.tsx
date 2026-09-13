import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { Tag } from "@/components/tag";
import { MDXContent } from "@/components/mdx";
import { getAllProjects, getProjectBySlug, getProjectSlugs } from "@/lib/projects";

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
  return {
    title: project.title,
    description: project.summary,
    openGraph: { images: [project.cover] },
  };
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

        <h1 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">
          {project.title}
        </h1>
        <p className="mt-4 text-lg text-muted">{project.summary}</p>

        <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-muted">
          <span>{project.role}</span>
          <span>·</span>
          <span>{project.company}</span>
          <span>·</span>
          <span>{project.period}</span>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <Tag key={s}>{s}</Tag>
          ))}
        </div>

        {(project.links?.demo || project.links?.github || project.links?.writeup) && (
          <div className="mt-6 flex flex-wrap gap-4">
            {project.links?.demo && (
              <Link
                href={project.links.demo}
                target="_blank"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
              >
                <ExternalLink size={14} /> Live demo
              </Link>
            )}
            {project.links?.github && (
              <Link
                href={project.links.github}
                target="_blank"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
              >
                <GithubIcon size={14} /> Source
              </Link>
            )}
          </div>
        )}
      </Reveal>

      <Reveal delay={0.05} className="relative mt-10 aspect-video overflow-hidden rounded-2xl border border-border">
        <Image src={project.cover} alt={project.title} fill className="object-cover" />
      </Reveal>

      {project.metrics?.length > 0 && (
        <Reveal delay={0.1} className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {project.metrics.map((m) => (
            <div key={m.label} className="rounded-2xl border border-border bg-card p-5 text-center">
              <p className="text-gradient text-2xl font-semibold">{m.value}</p>
              <p className="mt-1 text-xs text-muted">{m.label}</p>
            </div>
          ))}
        </Reveal>
      )}

      <Reveal delay={0.15} className="prose prose-invert-custom mt-12 max-w-none">
        <MDXContent source={project.content} />
      </Reveal>

      {all.length > 1 && (
        <div className="mt-16 border-t border-border pt-8">
          <p className="text-xs font-mono uppercase tracking-[0.15em] text-muted">Next up</p>
          <Link
            href={`/projects/${next.slug}`}
            className="mt-2 block text-xl font-semibold hover:text-accent"
          >
            {next.title} →
          </Link>
        </div>
      )}
    </article>
  );
}
