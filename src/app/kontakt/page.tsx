import type { Metadata } from "next";
import Contact from "@/components/Contact";
import Faq from "@/components/Faq";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Kontakt – Dr. Ahlhoff GmbH Steuerberatung Berlin",
  description:
    "Dr. Ahlhoff GmbH, Kaiserdamm 31, 14057 Berlin · Telefon (030) 306985-0 · email@ahlhoff.de — fordern Sie Ihren Rückruf an, wir melden uns innerhalb von 24 Stunden.",
};

export default function KontaktPage() {
  return (
    <PageShell>
      <PageHero
        crumbs={[
          { label: "Startseite", href: ROUTES.home },
          { label: "Kontakt", href: ROUTES.kontakt },
        ]}
        eyebrow="Kontakt"
        title={
          <>
            Wir freuen uns auf <span className="text-blue">Ihre Nachricht</span>
          </>
        }
        intro="Rufen Sie uns an, schreiben Sie uns oder fordern Sie direkt über das Formular einen Rückruf an. Sie finden uns am Kaiserdamm 31 in Berlin-Charlottenburg."
      />
      <Contact number={null} />
      <Faq number={null} />
    </PageShell>
  );
}
