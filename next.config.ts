import type { NextConfig } from "next";

// Static export for GitHub Pages: `next build` writes plain HTML/CSS/JS to out/.
// A static host has no server, so this config can't use headers(), redirects(),
// route handlers that read the request, or the built-in image optimizer.
const nextConfig: NextConfig = {
  output: "export",
  images: {
    // Images in public/ are already WebP/JPEG at display size; serve them as-is.
    unoptimized: true,
  },
};

export default nextConfig;
