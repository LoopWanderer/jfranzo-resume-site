import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export type PostFrontmatter = {
  title: string;
  slug: string;
  excerpt: string;
  date: string;
  tags: string[];
  cover?: string;
  draft?: boolean;
};

export type Post = PostFrontmatter & { content: string; readingTime: string };

function readPostFile(filename: string): Post {
  const raw = fs.readFileSync(path.join(BLOG_DIR, filename), "utf8");
  const { data, content } = matter(raw);
  return {
    ...(data as PostFrontmatter),
    content,
    readingTime: readingTime(content).text,
  };
}

export function getAllPosts({ includeDrafts = false } = {}): Post[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"))
    .map(readPostFile)
    .filter((p) => includeDrafts || !p.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostSlugs(): string[] {
  return getAllPosts({ includeDrafts: true }).map((p) => p.slug);
}

export function getPostBySlug(slug: string): Post | undefined {
  return getAllPosts({ includeDrafts: true }).find((p) => p.slug === slug);
}
