import { ARTICLES, type Article, type Category } from "@/lib/blog";
import { ARTICLES_EN } from "@/lib/blog-en";
import type { Locale } from "@/lib/i18n";

/** Articles of a language (same order in both: the DE ↔ EN pairs share an index, see lib/i18n BLOG_SLUGS). */
export const articlesFor = (locale: Locale): Article[] => (locale === "en" ? ARTICLES_EN : ARTICLES);

export const articlesByDateFor = (locale: Locale) => [...articlesFor(locale)].sort((a, b) => b.date.localeCompare(a.date));

export const articleBySlugFor = (locale: Locale, slug: string) => articlesFor(locale).find((a) => a.slug === slug);

/** The categories stay German in the data (filter keys); English pages show these labels. */
const CATEGORY_EN: Record<Category, string> = {
  Unternehmen: "Business",
  Gestaltung: "Tax planning",
  Privatpersonen: "Private individuals",
  Digitalisierung: "Digitalisation",
};

export const categoryLabel = (locale: Locale, c: Category) => (locale === "en" ? CATEGORY_EN[c] : c);

const tag = (locale: Locale) => (locale === "en" ? "en-GB" : "de-DE");

/** "18. September 2026" / "18 September 2026" */
export const formatDateFor = (locale: Locale, iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString(tag(locale), { day: "numeric", month: "long", year: "numeric" });

/** "18. Sept. 2026" / "18 Sept 2026" */
export const formatDateShortFor = (locale: Locale, iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString(tag(locale), { day: "numeric", month: "short", year: "numeric" });
