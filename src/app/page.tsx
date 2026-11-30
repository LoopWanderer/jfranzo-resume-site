import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/hero";
import { StatCard } from "@/components/stat-card";
import { SectionHeading } from "@/components/section-heading";
import { ProjectCard } from "@/components/project-card";
import { RevealGroup } from "@/components/reveal";
import { getFeaturedProjects, toSummary } from "@/lib/projects";
import { getAllPosts } from "@/lib/blog";

export default function Home() {
  const projects = getFeaturedProjects(6).map(toSummary);
  const posts = getAllPosts().slice(0, 2);

  return (
    <>
      <Hero />

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <RevealGroup className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <StatCard value="8+" label="Years in production AI" />
          <StatCard value="40" label="Production AI projects" />
          <StatCard value="24+" label="Agents run in production" />
          <StatCard value="99.5%+" label="Production success rate" />
        </RevealGroup>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Selected Work"
            title="A few systems I've built"
            description="From autonomous multi-agent platforms to production computer vision — end-to-end, not just notebooks."
          />
          <Link
            href="/projects"
            className="group inline-flex items-center gap-1 text-sm font-medium text-accent"
          >
            All case studies
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      {posts.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 pb-24">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="Writing" title="From the blog" />
            <Link
              href="/blog"
              className="group inline-flex items-center gap-1 text-sm font-medium text-accent"
            >
              Read more
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group rounded-2xl border border-border bg-card p-6 transition-colors hover:border-accent"
              >
                <p className="font-mono text-xs text-muted">{post.date} · {post.readingTime}</p>
                <h3 className="mt-2 text-lg font-semibold group-hover:text-accent">{post.title}</h3>
                <p className="mt-2 text-sm text-muted line-clamp-2">{post.excerpt}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="mx-auto max-w-6xl px-6 pb-28">
        <div className="glow-border relative overflow-hidden rounded-3xl border border-border bg-card px-8 py-14 text-center sm:px-16">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Have an AI system worth building right?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted">
            Whether you&rsquo;re hiring, scoping a project, or just want to talk shop
            about agentic systems and RAG — I&rsquo;d like to hear about it.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-transform hover:scale-[1.03]"
            >
              Start a conversation
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium hover:border-accent hover:text-accent"
            >
              More about me
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
