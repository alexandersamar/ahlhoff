import type { Metadata } from "next";
import Button from "@/components/Button";
import Contact from "@/components/Contact";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import Process from "@/components/Process";
import Services from "@/components/Services";
import Specializations from "@/components/Specializations";

export const metadata: Metadata = {
  title: "Leistungen – Dr. Ahlhoff GmbH Steuerberatung Berlin",
  description:
    "Jahresabschluss, Holdingmodelle, Steuergestaltung für die GmbH, Unternehmensnachfolge, Steuerberatung für Privatpersonen und digitale Prozesse — unsere Leistungen im Überblick.",
};

export default function LeistungenPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Leistungen"
        title={
          <>
            Steuerberatung, die <span className="text-blue">mitdenkt</span>
          </>
        }
        intro="Sechs Kernbereiche für Kapitalgesellschaften, Unternehmer und Privatpersonen — von der Struktur über die laufende Buchführung bis zur Nachfolge."
        image={{ src: "/images/services/meeting.jpg", alt: "Beratungsgespräch in der Kanzlei" }}
        actions={
          <>
            <Button href="#kontakt">Erstgespräch vereinbaren</Button>
            <Button href="#leistungen" variant="outline">
              Alle Leistungen
            </Button>
          </>
        }
      />
      <Services number={null} linkToPages />
      <Specializations nextLight />
      <Process number={null} />
      <Contact number={null} />
    </PageShell>
  );
}
