import type { Locale } from "@/lib/i18n";
import { SERVICE_EXTRAS, SERVICE_PAGES } from "@/lib/services-content";
import { SERVICE_EXTRAS_EN, SERVICE_PAGES_EN } from "@/lib/services-content-en";

/** Service pages of a language (same order in both — the DE ↔ EN slug pairs are in lib/i18n SERVICE_SLUGS). */
export const servicePagesFor = (locale: Locale) => (locale === "en" ? SERVICE_PAGES_EN : SERVICE_PAGES);

export const serviceExtrasFor = (locale: Locale, slug: string) => (locale === "en" ? SERVICE_EXTRAS_EN : SERVICE_EXTRAS)[slug];

export const serviceBySlugFor = (locale: Locale, slug: string) => servicePagesFor(locale).find((s) => s.slug === slug);
