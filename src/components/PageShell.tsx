import type { ReactNode } from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import SocialRail from "@/components/SocialRail";

/**
 * Frame of every sub-page: the same header, footer and social rail as the homepage. `.subpage` (globals.css) adds the
 * Figma "subpage" top shadow over the brick pattern.
 */
export default function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <main className="subpage">{children}</main>
      <Footer />
      <SocialRail />
    </>
  );
}
