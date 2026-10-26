import type { MetadataRoute } from "next";
import { articlePageCount, ARTICLES } from "@/lib/blog";
import { SITE_URL } from "@/lib/firm";
import { article, blogPage, ROUTES, SERVICE_BASE } from "@/lib/routes";
import { SERVICE_PAGES } from "@/lib/services-content";

// static export: written once at build time to out/sitemap.xml
export const dynamic = "force-static";

/** Every page of the site (the English copy follows once it exists). */
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${SITE_URL}${path}`;
  const pages = [
    { path: ROUTES.home, priority: 1 },
    ...SERVICE_PAGES.map((s) => ({ path: `${SERVICE_BASE}${s.slug}/`, priority: 0.9 })),
    { path: ROUTES.ueberUns, priority: 0.8 },
    { path: ROUTES.kontakt, priority: 0.8 },
    { path: ROUTES.blog, priority: 0.7 },
    ...Array.from({ length: articlePageCount() - 1 }, (_, i) => ({ path: blogPage(i + 2), priority: 0.4 })),
    { path: ROUTES.hilfecenter, priority: 0.5 },
    { path: ROUTES.impressum, priority: 0.2 },
    { path: ROUTES.datenschutz, priority: 0.2 },
  ];
  return [
    ...pages.map((p) => ({ url: url(p.path), priority: p.priority })),
    ...ARTICLES.map((a) => ({ url: url(article(a.slug)), lastModified: a.date, priority: 0.6 })),
  ];
}
