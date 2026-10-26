import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Ticker from "@/components/Ticker";
import ParallaxDemo from "./ParallaxDemo";

/* TEST PAGE (not linked, noindex): parallax strengths for the homepage hero photos (office + team cut-out). Delete when decided. */
export const metadata: Metadata = { title: "Test – Parallax", robots: { index: false, follow: false } };

export default function ParallaxTestPage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Ticker />
        <Services />
      </main>
      <Footer />
      <ParallaxDemo />
    </>
  );
}
