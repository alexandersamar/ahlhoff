import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/firm";

// static export: written once at build time to out/robots.txt
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  // Preview builds (GitHub Pages, PREVIEW=1): block everything
  if (process.env.PREVIEW) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
