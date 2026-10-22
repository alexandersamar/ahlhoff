import type { Metadata } from "next";
import About from "./v31/About";
import Contact from "./v31/Contact";
import Faq from "./v31/Faq";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Process from "./v31/Process";
import Services from "./v31/Services";
import SocialRail from "@/components/SocialRail";
import Specializations from "./v31/Specializations";
import Team from "./v31/Team";
import Ticker from "@/components/Ticker";
import type { InfoItem } from "@/components/InfoBar";
import type { ReactNode } from "react";

/** changed text on the blue info bar: white chip with red text (red alone is unreadable on blue) */
const red = (t: ReactNode) => (<span className="bg-white px-1 text-red">{t}</span>) as unknown as string;

/* v3.1 (client document): "Holding & Optimierung" → "Digitale Kanzlei"; Google rating out → "Seit 1981" (sub-line ours:
   "Über 40 Jahre Erfahrung", so "Berlin" isn't repeated); icons from the client (cloud upload, medal) */
const INFO: InfoItem[] = [
  { title: "Standort Berlin", text: "Bundesweit für Sie da", icon: "/images/hero/icon-location.svg" },
  { title: red("Digitale Kanzlei"), text: red("Belege online, optimierte Prozesse"), icon: "/images/hero/icon-upload.svg", iconScale: 0.9 },
  { title: "Persönliche Beratung", text: "Direkt auf Augenhöhe", icon: "/images/hero/icon-user.svg" },
  { title: red("Seit 1981"), text: red("Über 40 Jahre Erfahrung"), icon: "/images/hero/icon-medal.svg", iconScale: 1.12 },
];

/* TEST PAGE (not linked, noindex): a copy of the homepage with the texts of the client's document
   ahlhoff_homepage_v3.1_texte_LH.docx (changed texts red, deleted ones struck through). Sections with changes are local
   copies in ./v31 — the real homepage is untouched. Delete when done. */
export const metadata: Metadata = { title: "Test – Startseite (Kopie)", robots: { index: false, follow: false } };

export default function HomeCopyPage() {
  return (
    <>
      <Header />
      <main>
        <Hero info={INFO} />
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
