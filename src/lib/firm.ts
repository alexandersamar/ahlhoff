/**
 * Firm facts shown in several places — change them here only.
 * Office hours as on the firm's Google Business profile (checked 2026-10-21: Mo–Do 08:00–16:30, Fr 08:00–16:00,
 * Sa/So closed). The Google rating is no longer shown (client, v3.1: "Google Bewertung raus").
 */
export const OFFICE_HOURS = "Mo–Do 08:00–16:30 · Fr 08:00–16:00";

/** Canonical site URL (the current site redirects ahlhoff.de → www.ahlhoff.de) — metadataBase, sitemap, robots, JSON-LD. */
/** Phone as shown: German local format on German pages, international on English pages (the link is always tel:+49…). */
export const phoneLabel = (locale: "de" | "en") => (locale === "en" ? "+49 30 306985-0" : "(030) 306985-0");

export const SITE_URL = "https://www.ahlhoff.de";
export const FIRM_NAME = "Dr. Ahlhoff GmbH Steuerberatungsgesellschaft Treuhandgesellschaft";

/** Google Maps search for the office (contact details, map card). */
export const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=Kaiserdamm+31,+14057+Berlin";
