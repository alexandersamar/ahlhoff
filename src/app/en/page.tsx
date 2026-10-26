import type { Metadata } from "next";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Process from "@/components/Process";
import Services from "@/components/Services";
import SocialRail from "@/components/SocialRail";
import Specializations from "@/components/Specializations";
import Team from "@/components/Team";
import Ticker from "@/components/Ticker";

export const metadata: Metadata = {
  title: "Dr. Ahlhoff GmbH – Tax Consultancy in Berlin",
  description:
    "Proactive tax advice that thinks ahead. We support growth-oriented entrepreneurs with bookkeeping, annual financial statements, tax planning and strategic decisions — across Germany.",
  alternates: { canonical: "/en/", languages: { de: "/", en: "/en/" } },
};

/** English homepage — the same sections as the German one (app/page.tsx) with `locale="en"`. */
export default function HomePageEn() {
  return (
    <>
      <Header />
      <main lang="en">
        <Hero locale="en" />
        <Ticker locale="en" />
        <Services locale="en" />
        <Specializations />
        <About locale="en" />
        <Team locale="en" />
        <Process locale="en" />
        <Faq locale="en" />
        <Contact locale="en" />
      </main>
      <Footer locale="en" />
      <SocialRail locale="en" />
    </>
  );
}
