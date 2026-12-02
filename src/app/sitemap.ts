import type { MetadataRoute } from "next";
import { personal } from "@/lib/data";
import { getAllProjects } from "@/lib/projects";
import { getAllPosts } from "@/lib/blog";

// Required by `output: "export"`: written to out/sitemap.xml at build time.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = `https://${personal.domain}`;
  const staticRoutes = ["", "/about", "/experience", "/projects", "/blog", "/resume", "/contact"].map(
    (route) => ({
      url: `${base}${route}`,
      lastModified: new Date(),
    })
  );

  const projectRoutes = getAllProjects().map((p) => ({
    url: `${base}/projects/${p.slug}`,
    lastModified: new Date(),
  }));

  const postRoutes = getAllPosts().map((p) => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: new Date(p.date),
  }));

  return [...staticRoutes, ...projectRoutes, ...postRoutes];
}
