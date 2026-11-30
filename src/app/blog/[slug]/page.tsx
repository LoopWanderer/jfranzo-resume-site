import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Tag } from "@/components/tag";
import { MDXContent } from "@/components/mdx";
import { getPostBySlug, getPostSlugs } from "@/lib/blog";

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  // A page-level openGraph/twitter object replaces the layout's rather than
  // merging with it, so restate the image (falling back to the site banner).
  const images = [post.cover ?? "/images/banner.png"];
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      tags: post.tags,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <article className="mx-auto max-w-3xl px-6 py-20">
      <Reveal>
        <Link href="/blog" className="inline-flex items-center gap-1 text-sm text-muted hover:text-accent">
          <ArrowLeft size={14} />
          All posts
        </Link>

        <p className="mt-6 font-mono text-xs text-muted">
          {post.date} · {post.readingTime}
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{post.title}</h1>

        <div className="mt-4 flex flex-wrap gap-2">
          {post.tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
      </Reveal>

      <Reveal delay={0.05} className="prose prose-invert-custom mt-12 max-w-none">
        <MDXContent source={post.content} />
      </Reveal>
    </article>
  );
}
