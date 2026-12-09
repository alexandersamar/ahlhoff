/**
 * next/image loader for the static export: raster images in /images are served as the WebP variants that
 * scripts/optimize-images.mjs writes to /_img (<path>-<width>.webp). SVGs and anything else are served as they are
 * (the ?w= only keeps the URL width-specific, which next/image expects from a loader).
 */
import { asset } from "@/lib/base-path";

export default function imageLoader({ src, width }: { src: string; width: number }) {
  if (src.startsWith("/images/") && /\.(jpe?g|png|webp)$/i.test(src)) {
    return asset(`/_img/${src.slice("/images/".length).replace(/\.[^.]+$/, "")}-${width}.webp`);
  }
  return `${asset(src)}?w=${width}`;
}
