import type { NextConfig } from "next";

// Static export for GitHub Pages at https://hmredmond.github.io/cv/
const nextConfig: NextConfig = {
  output: "export",
  basePath: "/cv",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
