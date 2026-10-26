/**
 * Cookie consent, kept in localStorage (static site — no server).
 * - site-wide choice (CookieNotice): "all" = optional services allowed, "necessary" = only what the site needs;
 *   `null` = not decided yet → the notice is shown.
 * - map: allowed by "all" or by its own switch on the map (ContactMap), which only unlocks the map.
 * - help center (Hilfecenter iframe, fragdeinekanzlei.de): the same — "all" or its own switch.
 * Every change fires `CONSENT_EVENT` on window so mounted components can react without a reload.
 */
export type Consent = "all" | "necessary";

const KEY = "ahlhoff-consent";
const MAP_KEY = "ahlhoff-consent-map";
const HELP_KEY = "ahlhoff-consent-help";
export const CONSENT_EVENT = "ahlhoff-consent";

function read(key: string) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // storage blocked (private mode etc.) — the choice only lasts for this page view
  }
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

export function getConsent(): Consent | null {
  const v = read(KEY);
  return v === "all" || v === "necessary" ? v : null;
}

export function setConsent(value: Consent) {
  write(KEY, value);
}

export function mapAllowed() {
  return getConsent() === "all" || read(MAP_KEY) === "1";
}

export function allowMap() {
  write(MAP_KEY, "1");
}

export function helpAllowed() {
  return getConsent() === "all" || read(HELP_KEY) === "1";
}

export function allowHelp() {
  write(HELP_KEY, "1");
}

/** "Cookie-Einstellungen" (footer): forget every choice, so the notice shows again. */
export function resetConsent() {
  try {
    localStorage.removeItem(KEY);
    localStorage.removeItem(MAP_KEY);
    localStorage.removeItem(HELP_KEY);
  } catch {
    // nothing stored
  }
  window.dispatchEvent(new Event(CONSENT_EVENT));
}
