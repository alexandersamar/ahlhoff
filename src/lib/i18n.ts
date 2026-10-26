/**
 * Two languages, each its own copy of the site: German at the root, English under /en/ with English URLs (client's pick).
 * Server components get `locale` as a prop; client components read it from the path (`useLocale`, lib/use-locale.ts).
 * `t(locale, { de, en })` picks a string; `alternatePath` maps a page to its counterpart for the language switch / hreflang.
 */
export type Locale = "de" | "en";

export const t = <T,>(locale: Locale, v: { de: T; en: T }): T => v[locale];

export const localeFromPath = (path: string): Locale => (path === "/en" || path.startsWith("/en/") ? "en" : "de");

/** service slugs, same order as SERVICES (DE) / SERVICES_EN */
export const SERVICE_SLUGS: [de: string, en: string][] = [
  ["erstellung-jahresabschluesse-finanzbuchfuehrungen", "annual-accounts-bookkeeping"],
  ["planung-holdingmodelle", "holding-structures"],
  ["steuergestaltung-kapitalgesellschaften", "tax-planning-corporations"],
  ["unternehmensnachfolge", "business-succession"],
  ["steuerberatung-privatpersonen", "tax-advice-private-individuals"],
  ["digitale-prozessoptimierung", "digital-process-optimisation"],
  ["betriebswirtschaftliche-beratung", "business-consulting"],
];

/** blog article slugs DE ↔ EN (same order as ARTICLES / ARTICLES_EN) — kept here so the header doesn't load the articles */
export const BLOG_SLUGS: [de: string, en: string][] = [
  ["handwerker-haushaltshilfe-steuern-sparen", "tradespeople-household-services-save-tax"],
  ["e-rechnung-pflicht-was-unternehmen-jetzt-tun-sollten", "e-invoicing-mandate-what-businesses-should-do-now"],
  ["holding-gmbh-wann-lohnt-sie-sich", "holding-company-when-is-it-worth-it"],
  ["steuererklaerung-diese-unterlagen-brauchen-wir", "tax-return-documents-we-need-from-you"],
  ["unternehmensnachfolge-frueh-planen", "business-succession-plan-early"],
  ["datev-unternehmen-online-belege-digital", "datev-unternehmen-online-digital-receipts"],
  ["sachbezuege-mitarbeiter-steuerfrei-belohnen", "benefits-in-kind-reward-employees-tax-free"],
  ["grundsteuer-bescheid-pruefen", "property-tax-how-to-check-your-assessment"],
  ["freiberufler-gmbh-oder-einzelpraxis", "freelance-professionals-gmbh-or-sole-practice"],
  ["gobd-ordnung-digitale-buchhaltung", "gobd-order-in-digital-bookkeeping"],
  ["erbschaft-schenkung-freibetraege-nutzen", "inheritance-and-gifts-using-tax-free-allowances"],
  ["jahresabschluss-fristen-unterlagen", "annual-financial-statements-deadlines-documents"],
  ["firmenwagen-ein-prozent-oder-fahrtenbuch", "company-car-one-percent-rule-or-logbook"],
  ["investitionsabzugsbetrag-steuern-sparen", "investment-deduction-save-tax-before-you-buy"],
];

/** fixed pages DE ↔ EN */
const PAGES: [de: string, en: string][] = [
  ["/", "/en/"],
  ["/ueber-uns/", "/en/about/"],
  ["/kontakt/", "/en/contact/"],
  ["/blog/", "/en/blog/"],
  ["/impressum/", "/en/legal-notice/"],
  ["/datenschutz/", "/en/privacy/"],
  ["/hilfecenter/", "/en/help-center/"],
  ["/datev-login/", "/en/datev-login/"],
];

/** The same page in the other language (falls back to that language's home). */
export function alternatePath(path: string): string {
  const p = path.endsWith("/") ? path : `${path}/`;
  const from: Locale = localeFromPath(p);
  const i = from === "de" ? 0 : 1;
  const o = 1 - i;
  for (const pair of PAGES) if (pair[i] === p) return pair[o];
  const svc = from === "de" ? /^\/leistungen\/([^/]+)\/$/ : /^\/en\/services\/([^/]+)\/$/;
  const blog = from === "de" ? /^\/blog\/([^/]+)\/$/ : /^\/en\/blog\/([^/]+)\/$/;
  const page = from === "de" ? /^\/blog\/seite\/(\d+)\/$/ : /^\/en\/blog\/page\/(\d+)\/$/;
  let m = p.match(page);
  if (m) return from === "de" ? `/en/blog/page/${m[1]}/` : `/blog/seite/${m[1]}/`;
  m = p.match(svc);
  if (m) {
    const pair = SERVICE_SLUGS.find((s) => s[i] === m![1]);
    if (pair) return from === "de" ? `/en/services/${pair[1]}/` : `/leistungen/${pair[0]}/`;
  }
  m = p.match(blog);
  if (m) {
    const pair = BLOG_SLUGS.find((s) => s[i] === m![1]);
    if (pair) return from === "de" ? `/en/blog/${pair[1]}/` : `/blog/${pair[0]}/`;
  }
  return from === "de" ? "/en/" : "/";
}
