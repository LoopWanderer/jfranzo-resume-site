import type { NextConfig } from "next";
import { personal, resumeDownloadName } from "./src/lib/data";

const nextConfig: NextConfig = {
  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  async headers() {
    return [
      // Open the resume in the browser, but save it under the full name.
      {
        source: personal.resumePdf,
        headers: [
          { key: "Content-Disposition", value: `inline; filename="${resumeDownloadName}"` },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // The resume PDF used to live at /resume.pdf; keep old links working.
      { source: "/resume.pdf", destination: personal.resumePdf, permanent: true },
    ];
  },
};

export default nextConfig;
