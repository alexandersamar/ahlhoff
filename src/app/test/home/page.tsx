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

/* TEST PAGE (not linked, noindex): a copy of the homepage (app/page.tsx) to try changes without touching the real one. Delete when done. */
export const metadata: Metadata = { title: "Test – Startseite (Kopie)", robots: { index: false, follow: false } };

export default function HomeCopyPage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Ticker />
        <Services />
        <Specializations />
        <About />
        <Team />
        <Process />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <SocialRail />
    </>
  );
}
