import { SERVICE_SLUGS, type Locale } from "@/lib/i18n";

/**
 * Site routes — the single place for page URLs (trailingSlash: true → every path ends with "/").
 * German at the root, English under /en/ with English URLs: use the `…For(locale)` helpers in locale-aware components.
 */

export type PageLink = { label: string; href: string };

export const ROUTES = {
  home: "/",
  // no overview page (it duplicated the homepage): "Leistungen" = the homepage's Leistungen block
  leistungen: "/#leistungen",
  ueberUns: "/ueber-uns/",
  // the team has no page of its own — it is a section of "Über uns"
  team: "/ueber-uns/#team",
  blog: "/blog/",
  kontakt: "/kontakt/",
  impressum: "/impressum/",
  datenschutz: "/datenschutz/",
  // page not built yet (client: link to it anyway — 404 until it exists)
  datevLogin: "/datev-login/",
  hilfecenter: "/hilfecenter/",
} as const;

/** the service pages live under /leistungen/<slug>/ */
export const SERVICE_BASE = "/leistungen/";
const service = (slug: string) => `${SERVICE_BASE}${slug}/`;

/**
 * The 7 services, in the order of the Leistungen block (Services.tsx) — used by the header submenu,
 * the ticker under the hero and the footer column.
 */
export const SERVICES: PageLink[] = [
  { label: "Erstellung von Jahresabschlüssen und Finanzbuchführungen", href: service("erstellung-jahresabschluesse-finanzbuchfuehrungen") },
  { label: "Planung von Holdingmodellen", href: service("planung-holdingmodelle") },
  { label: "Steuergestaltung für Kapitalgesellschaften", href: service("steuergestaltung-kapitalgesellschaften") },
  { label: "Unternehmensnachfolge", href: service("unternehmensnachfolge") },
  { label: "Steuerberatung Privatpersonen", href: service("steuerberatung-privatpersonen") },
  { label: "Digitale Prozessoptimierung", href: service("digitale-prozessoptimierung") },
  { label: "Betriebswirtschaftliche Beratung", href: service("betriebswirtschaftliche-beratung") },
];

/** Blog article page. */
export const article = (slug: string) => `${ROUTES.blog}${slug}/`;

/** Blog archive page n (1 = /blog/). */
export const blogPage = (n: number) => (n <= 1 ? ROUTES.blog : `${ROUTES.blog}seite/${n}/`);

/** Company social profiles (taken from the current site ahlhoff.de). */
export const SOCIAL = {
  facebook: "https://www.facebook.com/Dr-Ahlhoff-GmbH-Steuerberatungsgesellschaft-Treuhandgesellschaft-107469351121583",
  linkedin: "https://www.linkedin.com/company/dr-ahlhoff-gmbh-steuerberatungsgesellschaft-treuhandgesellschaft/",
  xing: "https://www.xing.com/companies/dr.ahlhoffgmbhsteuerberatungsgesellschafttreuhandgesellschaft",
} as const;

/** Firm pages — main nav and the footer "Kanzlei" column. */
export const FIRM: PageLink[] = [
  { label: "Über uns", href: ROUTES.ueberUns },
  { label: "Blog", href: ROUTES.blog },
  { label: "Kontakt", href: ROUTES.kontakt },
];

/* ---------- English (/en/) ---------- */

export const ROUTES_EN = {
  home: "/en/",
  leistungen: "/en/#leistungen",
  ueberUns: "/en/about/",
  team: "/en/about/#team",
  blog: "/en/blog/",
  kontakt: "/en/contact/",
  impressum: "/en/legal-notice/",
  datenschutz: "/en/privacy/",
  datevLogin: "/en/datev-login/",
  hilfecenter: "/en/help-center/",
} as const;

export const SERVICE_BASE_EN = "/en/services/";

const SERVICE_TITLES_EN = [
  "Annual Financial Statements and Bookkeeping",
  "Holding Structure Planning",
  "Tax Planning for Corporations",
  "Business Succession",
  "Tax Advice for Private Individuals",
  "Digital Process Optimisation",
  "Business Management Consulting",
];

export const SERVICES_EN: PageLink[] = SERVICE_SLUGS.map(([, en], i) => ({ label: SERVICE_TITLES_EN[i], href: `${SERVICE_BASE_EN}${en}/` }));

export const FIRM_EN: PageLink[] = [
  { label: "About us", href: ROUTES_EN.ueberUns },
  { label: "Blog", href: ROUTES_EN.blog },
  { label: "Contact", href: ROUTES_EN.kontakt },
];

export const routesFor = (locale: Locale) => (locale === "en" ? ROUTES_EN : ROUTES);
export const servicesFor = (locale: Locale) => (locale === "en" ? SERVICES_EN : SERVICES);
export const firmFor = (locale: Locale) => (locale === "en" ? FIRM_EN : FIRM);
export const serviceBaseFor = (locale: Locale) => (locale === "en" ? SERVICE_BASE_EN : SERVICE_BASE);
export const articleFor = (locale: Locale, slug: string) => `${routesFor(locale).blog}${slug}/`;
export const blogPageFor = (locale: Locale, n: number) =>
  n <= 1 ? routesFor(locale).blog : `${routesFor(locale).blog}${locale === "en" ? "page" : "seite"}/${n}/`;
