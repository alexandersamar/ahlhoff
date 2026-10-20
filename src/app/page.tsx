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

export default function HomePage() {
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
