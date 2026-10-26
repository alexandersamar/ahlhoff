import type { ReactNode } from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import SocialRail from "@/components/SocialRail";
import type { Locale } from "@/lib/i18n";

/**
 * Frame of every sub-page: the same header, footer and social rail as the homepage. `.subpage` (globals.css) adds the
 * Figma "subpage" top shadow over the brick pattern.
 */
export default function PageShell({ children, locale = "de" }: { children: ReactNode; locale?: Locale }) {
  return (
    <>
      <Header />
      <main className="subpage" lang={locale === "en" ? "en" : undefined}>
        {children}
      </main>
      <Footer locale={locale} />
      <SocialRail locale={locale} />
    </>
  );
}
