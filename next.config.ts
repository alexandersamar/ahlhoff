import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static HTML export → `out/`
  output: "export",
  trailingSlash: true,
  // The default image loader needs a server; static export serves files as-is.
  images: {
    unoptimized: true,
  },
  // NB: cacheComponents / partialPrefetching (PPR) are not supported with output: "export".
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
