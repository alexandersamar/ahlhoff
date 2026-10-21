import type { Metadata } from "next";
import Image from "next/image";
import ContactForm from "@/components/ContactForm";
import ContactMap from "@/components/ContactMap";
import { ContactPersonQuote } from "@/components/ContactPerson";
import ContactStrip from "@/components/ContactStrip";
import Faq from "@/components/Faq";
import { PageHeader } from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import Process from "@/components/Process";
import { revealDelay } from "@/lib/reveal";
import { GOOGLE_PROFILE } from "@/lib/routes";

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
      >
        {/* Google rating (real profile data, lib/routes.ts): the hero info bar's star export, label size; 20 below the intro */}
        <a
          href={GOOGLE_PROFILE.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-[10px] flex flex-wrap items-center justify-center gap-x-[10px] gap-y-1 text-[14px] leading-5 text-dark/60"
          data-reveal
          style={revealDelay(300)}
        >
          <Image src="/images/hero/stars.svg" alt="" width={85} height={15} />
          <span>
            <strong className="font-bold text-dark">{GOOGLE_PROFILE.rating}</strong> · {GOOGLE_PROFILE.reviews} Google-Rezensionen
          </span>
          <span className="sr-only"> (öffnet Google Maps in neuem Tab)</span>
          <span aria-hidden className="transition-colors group-hover:text-blue">↗</span>
        </a>
      </PageHeader>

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
