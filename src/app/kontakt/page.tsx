import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import ContactMap from "@/components/ContactMap";
import { ContactPersonQuote } from "@/components/ContactPerson";
import ContactStrip from "@/components/ContactStrip";
import Faq from "@/components/Faq";
import { PageHeader } from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import Process from "@/components/Process";
import RatingRow from "@/components/RatingRow";
import { OFFICE_HOURS } from "@/lib/firm";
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
        introClassName="max-md:max-w-[480px]"
        title={
          <>
            Kostenloses <span className="text-blue">Erstgespräch</span> sichern
          </>
        }
        // the three ways right below (phone, e-mail, form) + the promise; the Erstgespräch itself is in the quote
        intro={
          <>
            Rufen Sie uns an, schreiben Sie uns oder fordern Sie einen Rückruf an.
            {/* own line from 660 up; phones: runs on */}
            <br className="max-md:hidden" />{" "}
            <strong className="font-bold text-dark">Wir melden uns innerhalb von 24&nbsp;Stunden.</strong>
          </>
        }
      >
        {/* rating 20 below the intro (gap 10 + 10) */}
        <RatingRow className="mt-[10px]" />
      </PageHeader>

      <section aria-label="Kontaktdaten und Rückrufformular" className="pb-[calc(var(--vs)*60px)]">
        {/* contacts → map + form: --hg (60 on 1420 / 1180, 40 below, like heading → content); columns too; phones 20 */}
        <div className="container-site flex flex-col gap-(--hg) max-md:gap-5">
          <div className="flex flex-col gap-5">
            <ContactStrip />
            {/* office hours: a quiet line 20 under the contact cards */}
            <p className="text-center text-[14px] leading-5 text-dark/60" data-reveal style={revealDelay(250)}>
              <strong className="font-bold text-dark">Bürozeiten</strong> {OFFICE_HOURS}
            </p>
          </div>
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
      {/* photo only (Karsten's quote is already in the contact person card): the homepage Über uns photo of both partners,
          cropped to keep ≈ 40px above the heads (heads start at 14% of the image; on the 960 step the photo is scaled to
          the box height, so the crop doesn't move vertically) */}
      <Process
        number={null}
        actions={false}
        withQuote={false}
        photo="/images/about/office.jpg"
        photoAlt="Karsten Ahlhoff und Dr. Lars Hemling in der Kanzlei"
        photoClassName="object-[50%_9%] md:object-[50%_18%] xl:object-[50%_73%] 2xl:object-[50%_32%]"
      />
      <Faq number={null} />
      <div className="pb-[calc(var(--vs)*60px)]" />
    </PageShell>
  );
}
