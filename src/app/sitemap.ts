import type { MetadataRoute } from "next";
import { articlePageCount } from "@/lib/blog";
import { articlesFor } from "@/lib/blog-locale";
import { SITE_URL } from "@/lib/firm";
import { alternatePath, type Locale } from "@/lib/i18n";
import { articleFor, blogPageFor, routesFor, serviceBaseFor } from "@/lib/routes";
import { servicePagesFor } from "@/lib/services-locale";

// static export: written once at build time to out/sitemap.xml
export const dynamic = "force-static";

/** Every page in both languages, each with its counterpart as hreflang alternate. */
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${SITE_URL}${path}`;
  const entries: MetadataRoute.Sitemap = [];
  const add = (path: string, priority: number, lastModified?: string) => {
    const other = alternatePath(path);
    const de = path.startsWith("/en/") ? other : path;
    const en = path.startsWith("/en/") ? path : other;
    entries.push({ url: url(path), priority, lastModified, alternates: { languages: { de: url(de), en: url(en) } } });
  };
  for (const locale of ["de", "en"] as Locale[]) {
    const r = routesFor(locale);
    add(r.home, 1);
    for (const s of servicePagesFor(locale)) add(`${serviceBaseFor(locale)}${s.slug}/`, 0.9);
    add(r.ueberUns, 0.8);
    add(r.kontakt, 0.8);
    add(r.blog, 0.7);
    for (let n = 2; n <= articlePageCount(); n++) add(blogPageFor(locale, n), 0.4);
    for (const a of articlesFor(locale)) add(articleFor(locale, a.slug), 0.6, a.date);
    add(r.hilfecenter, 0.5);
    add(r.impressum, 0.2);
    add(r.datenschutz, 0.2);
  }
  return entries;
}
