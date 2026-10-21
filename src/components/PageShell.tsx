import type { ReactNode } from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import SocialRail from "@/components/SocialRail";

/** Frame of every sub-page: the same header, footer and social rail as the homepage. */
export default function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
      <SocialRail />
    </>
  );
}
