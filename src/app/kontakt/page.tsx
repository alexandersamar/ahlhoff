import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import ContactMap from "@/components/ContactMap";
import ContactStrip from "@/components/ContactStrip";
import Faq from "@/components/Faq";
import { PageHeader } from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import QuoteBox from "@/components/QuoteBox";
import { revealDelay } from "@/lib/reveal";

export const metadata: Metadata = {
  title: "Kontakt – Dr. Ahlhoff GmbH Steuerberatung Berlin",
  description:
    "Dr. Ahlhoff GmbH, Kaiserdamm 31, 14057 Berlin · Telefon (030) 306985-0 · email@ahlhoff.de — fordern Sie Ihren Rückruf an, wir melden uns innerhalb von 24 Stunden.",
};

/** Kontakt: compact title, contact details row, contact person + callback form, full-width map, FAQ. */
export default function KontaktPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Kontakt"
        // phones: intro → contact cards 30
        className="max-md:pb-[30px]"
        title={
          <>
            Kostenloses <span className="text-blue">Erstgespräch</span> sichern
          </>
        }
        intro={
          <>
            Im Erstgespräch ordnen wir Ihre Situation ein und zeigen, wo steuerliches Potenzial liegt — ehrlich, verständlich und
            unverbindlich. <span className="font-semibold text-dark">Wir melden uns innerhalb von 24 Stunden.</span>
          </>
        }
      />

      <section aria-label="Kontaktdaten und Rückrufformular" className="pb-[calc(var(--vs)*60px)]">
        {/* contacts → photo/quote + form → map: --hg (60 on 1420 / 1180, 40 below, like heading → content); columns too; phones 20 */}
        <div className="container-site flex flex-col gap-(--hg) max-md:gap-5">
          <ContactStrip />
          <div className="grid gap-(--hg) max-md:gap-5 lg:grid-cols-2">
            {/* the homepage "Kooperationsschritte" photo + quote card, with the contact person's photo and texts */}
            <QuoteBox
              photo="/images/team/karsten-ahlhoff.jpg"
              alt="Karsten Ahlhoff"
              label="Ihr persönlicher Ansprechpartner"
              quote="Im Erstgespräch hören wir zu, ordnen Ihre Situation ein und sagen Ihnen ehrlich, wo wir Potenzial sehen — kostenlos und unverbindlich."
              tone="white"
              className="h-full"
            />
            {/* stacked (660 and phones): form first, then the quote */}
            <div className="min-w-0 max-lg:order-first" data-reveal style={revealDelay(200)}>
              <ContactForm />
            </div>
          </div>
          <div data-reveal="fade">
            {/* homepage map: min 320 / 400 from sm; desktop height = Figma map 458 (scaled) */}
            <ContactMap className="lg:h-[calc(var(--s)*458px)]" />
          </div>
        </div>
      </section>

      <Faq number={null} />
      <div className="pb-[calc(var(--vs)*60px)]" />
    </PageShell>
  );
}
