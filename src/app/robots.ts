import type { MetadataRoute } from "next";
import { personal } from "@/lib/data";

// Required by `output: "export"`: written to out/robots.txt at build time.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `https://${personal.domain}/sitemap.xml`,
  };
}
