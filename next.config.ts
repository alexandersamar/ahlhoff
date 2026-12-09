import type { NextConfig } from "next";
import { DEVICE_SIZES, IMAGE_SIZES } from "./image-widths.mjs";

const nextConfig: NextConfig = {
  // Static HTML export → `out/`
  output: "export",
  trailingSlash: true,
  // Empty for ahlhoff.de (served at the root). Sub-path previews (GitHub Pages): NEXT_PUBLIC_BASE_PATH=/ahlhoff npm run build
  // — see src/lib/base-path.ts for the files next/link doesn't prefix by itself.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
  // The default image loader needs a server. Instead, scripts/optimize-images.mjs writes WebP variants at build time and
  // this loader points srcset at them (responsive, ~10× lighter than the original JPEGs).
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: DEVICE_SIZES,
    imageSizes: IMAGE_SIZES,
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
