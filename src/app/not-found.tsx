import type { Metadata } from "next";
import NotFoundContent from "@/components/pages/NotFoundContent";

export const metadata: Metadata = {
  title: "Seite nicht gefunden · Page not found – Dr. Ahlhoff GmbH",
};

/**
 * 404 for every unmatched URL (static export → out/404.html; Next adds robots noindex) — client's pick, variant 2 of the
 * former 404 test page: the big 404 in the hero's corner frame, then eyebrow / title / text exactly like the Blog & News
 * header (PageHeader: 10 apart, same sizes), 40 to the 404 and to the buttons. The frame "scans" (animate-frame-scan). Top = the PageHeader's (110/140/190/210),
 * bottom → footer 120 × --vs (homepage rhythm).
 */
export default function NotFound() {
  return <NotFoundContent />;
}
