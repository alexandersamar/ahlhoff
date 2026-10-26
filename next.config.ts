import type { NextConfig } from "next";
import { DEVICE_SIZES, IMAGE_SIZES } from "./image-widths.mjs";

const nextConfig: NextConfig = {
  // Static HTML export → `out/`
  output: "export",
  trailingSlash: true,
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
