import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { RevealItem, RevealGroup } from "@/components/reveal";
import { Tag } from "@/components/tag";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description: "Field notes on agentic AI, RAG, fine-tuning, and computer vision in production.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <SectionHeading
        eyebrow="Writing"
        title="Field notes"
        description="What actually breaks (and works) when you take agentic AI and RAG past a demo."
      />

      <RevealGroup className="mt-14 space-y-6">
        {posts.length === 0 && (
          <p className="text-muted">No posts published yet — check back soon.</p>
        )}
        {posts.map((post) => (
          <RevealItem key={post.slug}>
            <Link
              href={`/blog/${post.slug}`}
              className="group block rounded-2xl border border-border bg-card p-6 transition-colors hover:border-accent"
            >
              <p className="font-mono text-xs text-muted">
                {post.date} · {post.readingTime}
              </p>
              <h2 className="mt-2 text-xl font-semibold group-hover:text-accent">
                {post.title}
              </h2>
              <p className="mt-2 text-muted">{post.excerpt}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {post.tags.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
            </Link>
          </RevealItem>
        ))}
      </RevealGroup>
    </div>
  );
}
