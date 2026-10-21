/**
 * Site routes — the single place for page URLs (trailingSlash: true → every path ends with "/").
 * Most of these pages don't exist yet; links point to their future URLs.
 */

export type PageLink = { label: string; href: string };

export const ROUTES = {
  home: "/",
  leistungen: "/leistungen/",
  ueberUns: "/ueber-uns/",
  // the team has no page of its own — it is a section of "Über uns"
  team: "/ueber-uns/#team",
  blog: "/blog/",
  kontakt: "/kontakt/",
  impressum: "/impressum/",
  datenschutz: "/datenschutz/",
} as const;

const service = (slug: string) => `${ROUTES.leistungen}${slug}/`;

/**
 * The 6 services, in the order of the Leistungen block (Services.tsx) — used by the header submenu,
 * the ticker under the hero and the footer column.
 */
export const SERVICES: PageLink[] = [
  { label: "Jahresabschluss & Buchführung", href: service("jahresabschluss-buchfuehrung") },
  { label: "Holdingmodelle & Strukturen", href: service("holdingmodelle-strukturen") },
  { label: "Steuergestaltung GmbH", href: service("steuergestaltung-gmbh") },
  { label: "Unternehmensnachfolge", href: service("unternehmensnachfolge") },
  { label: "Steuerberatung Privatpersonen", href: service("steuerberatung-privatpersonen") },
  { label: "Digitale Prozessoptimierung", href: service("digitale-prozessoptimierung") },
];

/** Blog article page. */
export const article = (slug: string) => `${ROUTES.blog}${slug}/`;

/** Specialization pages (slider "Spezialgebiete & Gestaltungsberatung") — one page per slide. */
export const specialization = (slug: string) => `/spezialgebiete/${slug}/`;

/** Company social profiles (taken from the current site ahlhoff.de). */
export const SOCIAL = {
  facebook: "https://www.facebook.com/Dr-Ahlhoff-GmbH-Steuerberatungsgesellschaft-Treuhandgesellschaft-107469351121583",
  linkedin: "https://www.linkedin.com/company/dr-ahlhoff-gmbh-steuerberatungsgesellschaft-treuhandgesellschaft/",
  xing: "https://www.xing.com/companies/dr.ahlhoffgmbhsteuerberatungsgesellschafttreuhandgesellschaft",
} as const;

/**
 * Google Business profile (reviews). Rating as shown there on 2026-10-21 — update when it changes:
 * 5,0 ★ from 10 reviews.
 */
export const GOOGLE_PROFILE = {
  url: "https://maps.google.com/?cid=3712378914049282104",
  rating: "5,0",
  reviews: 10,
} as const;

/** Firm pages — main nav and the footer "Kanzlei" column. */
export const FIRM: PageLink[] = [
  { label: "Über uns", href: ROUTES.ueberUns },
  { label: "Team", href: ROUTES.team },
  { label: "Kontakt", href: ROUTES.kontakt },
];
