import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import ContactMap from "@/components/ContactMap";
import { ContactPersonQuote } from "@/components/ContactPerson";
import ContactStrip from "@/components/ContactStrip";
import Faq from "@/components/Faq";
import { PageHeader } from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import Process from "@/components/Process";
import { revealDelay } from "@/lib/reveal";

export const metadata: Metadata = {
  title: "Kontakt – Dr. Ahlhoff GmbH Steuerberatung Berlin",
  description:
    "Dr. Ahlhoff GmbH, Kaiserdamm 31, 14057 Berlin · Telefon (030) 306985-0 · email@ahlhoff.de — fordern Sie Ihren Rückruf an, wir melden uns innerhalb von 24 Stunden.",
};

/** Kontakt: compact title, contact details row, contact person + map beside the callback form, cooperation steps, FAQ. */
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
        {/* contacts → map + form: --hg (60 on 1420 / 1180, 40 below, like heading → content); columns too; phones 20 */}
        <div className="container-site flex flex-col gap-(--hg) max-md:gap-5">
          <ContactStrip />
          <div className="grid gap-(--hg) max-md:gap-5 lg:grid-cols-2">
            {/* contact person card, then the map filling the rest of the form's height (homepage map: min 320 / 400 from sm) */}
            <div className="flex min-w-0 flex-col gap-(--hg) max-md:gap-5">
              <div data-reveal>
                <ContactPersonQuote />
              </div>
              <div className="flex flex-1 flex-col" data-reveal="fade" style={revealDelay(100)}>
                <ContactMap className="flex-1" />
              </div>
            </div>
            {/* stacked (660 and phones): form first, then the contact person and the map */}
            <div className="min-w-0 max-lg:order-first" data-reveal style={revealDelay(200)}>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* what happens after the request — the homepage cooperation steps (with Karsten Ahlhoff's photo + quote); no buttons: the form is right above */}
      {/* the photo box is lower here (no buttons under the steps), so the centred crop would cut the head: crop from
          higher up to keep ≈ 40px above the hair (phones: from the top — the most the photo has, ≈ 39px at 390) */}
      <Process number={null} actions={false} photoClassName="object-[50%_0%] md:object-[50%_38%] lg:object-[50%_24%]" />
      <Faq number={null} />
      <div className="pb-[calc(var(--vs)*60px)]" />
    </PageShell>
  );
}
