import type { ReactNode } from "react";

/** Texts changed by the client's document (ahlhoff_homepage_v3.1_texte_LH.docx) — rendered red on the test copy. */
export const CHANGED = new Set<string>();
/** register a changed data string (returns it unchanged) */
export const c = (s: string) => {
  CHANGED.add(s);
  return s;
};
/** render a data string, red when it was changed */
export function M({ t }: { t: ReactNode }) {
  return typeof t === "string" && CHANGED.has(t) ? <span className="text-red">{t}</span> : <>{t}</>;
}
/** inline red span for changed JSX text */
export function R({ children }: { children: ReactNode }) {
  return <span className="text-red">{children}</span>;
}
