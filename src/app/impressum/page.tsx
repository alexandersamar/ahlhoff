import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import CtaBanner from "@/components/CtaBanner";
import { MAPS_URL } from "@/components/ContactMap";
import { PageHeader } from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import { revealDelay } from "@/lib/reveal";
import { CARD } from "@/lib/styles";

export const metadata: Metadata = {
  title: "Impressum – Dr. Ahlhoff GmbH",
  description: "Impressum der Dr. Ahlhoff GmbH, Steuerberatungsgesellschaft Treuhandgesellschaft, Kaiserdamm 31, 14057 Berlin.",
};

/*
 * Taken from the current site (ahlhoff.de/impressum), updated: § 5 TMG → § 5 DDG (TMG replaced on 14.05.2024),
 * EU ODR platform removed (discontinued 20.07.2025). TODO (client): confirm "Vertreten durch" (the new site names
 * Karsten Ahlhoff and Dr. Lars Hemling as managing directors) and add USt-IdNr. / Berufshaftpflicht if required.
 */

const CONTACTS = [
  { label: "Telefon", value: "(030) 306985-0", href: "tel:+49303069850", icon: "/images/social/phone.svg" },
  { label: "E-Mail", value: "email@ahlhoff.de", href: "mailto:email@ahlhoff.de", icon: "/images/social/mail.svg" },
  { label: "Adresse", value: "Kaiserdamm 31, 14057 Berlin", href: MAPS_URL, icon: "/images/social/location.svg" },
];

/** One legal section as a card: heading + text in the prose style. */
function LegalCard({ title, children, delay, wide }: { title: ReactNode; children: ReactNode; delay: number; wide?: boolean }) {
  return (
    <section className={`${CARD} p-[30px] md:p-10 ${wide ? "md:col-span-2" : ""}`} data-reveal style={revealDelay(delay)}>
      <div className="prose-site">
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  );
}

export default function ImpressumPage() {
  return (
    <PageShell>
      <PageHeader eyebrow="Rechtliches" title="Impressum" />

      <div className="container-site grid gap-[10px] pb-[calc(var(--vs)*60px)] md:grid-cols-2">
        {/* company + contacts: the highlighted card */}
        <section className="flex flex-col gap-5 bg-blue p-[30px] text-white md:p-10" data-reveal>
          <h2 className="font-display text-[30px] leading-[32px] font-bold uppercase xl:text-[36px] xl:leading-[38px]">Angaben gemäß § 5 DDG</h2>
          <p className="text-[18px] leading-[28px] tracking-[-0.03em] text-white/80">
            <strong className="text-white">Dr. Ahlhoff GmbH</strong>
            <br />
            Steuerberatungsgesellschaft Treuhandgesellschaft
            <br />
            Kaiserdamm 31, 14057 Berlin
          </p>
          <ul className="flex flex-col gap-4">
            {CONTACTS.map((c) => (
              <li key={c.label}>
                <a href={c.href} className="group flex items-center gap-4" {...(c.href === MAPS_URL ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full border border-white/20 bg-white/10 transition-colors group-hover:bg-white/20">
                    <Image src={c.icon} alt="" width={20} height={20} className="size-5" />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-[14px] leading-5 text-white/60">{c.label}</span>
                    <span className="font-bold transition-colors group-hover:text-white/80">{c.value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <LegalCard title="Register und Vertretung" delay={100}>
          <p>
            Handelsregister: HRB 10855
            <br />
            Registergericht: Amtsgericht Charlottenburg
          </p>
          <p>
            <strong>Vertreten durch:</strong>
            <br />
            Dr. Jürgen Ahlhoff
          </p>
        </LegalCard>

        <LegalCard title="Berufsbezeichnung und berufsrechtliche Regelungen" delay={0} wide>
          <p>
            Berufsbezeichnung: Steuerberater (verliehen in Deutschland)
            <br />
            Zuständige Kammer: Steuerberaterkammer Berlin
          </p>
          <p>Es gelten folgende berufsrechtliche Regelungen:</p>
          <ul>
            <li>Steuerberatungsgesetz (StBerG)</li>
            <li>Durchführungsverordnungen zum Steuerberatungsgesetz (DVStB)</li>
            <li>Berufsordnung (BOStB)</li>
            <li>Steuerberatervergütungsverordnung (StBVV)</li>
          </ul>
          <p>
            Die Regelungen sind einsehbar unter{" "}
            <a href="https://www.bstbk.de/de/" target="_blank" rel="noopener noreferrer">
              www.bstbk.de
            </a>
            .
          </p>
        </LegalCard>

        <LegalCard title="Haftung für Inhalte" delay={0}>
          <p>
            Als Diensteanbieter sind wir für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Wir sind jedoch nicht
            verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine
            rechtswidrige Tätigkeit hinweisen.
          </p>
          <p>
            Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt.
            Eine diesbezügliche Haftung ist jedoch erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich. Bei Bekanntwerden
            von entsprechenden Rechtsverletzungen werden wir diese Inhalte umgehend entfernen.
          </p>
        </LegalCard>

        <LegalCard title="Haftung für Links" delay={100}>
          <p>
            Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Für die Inhalte der verlinkten
            Seiten ist stets der jeweilige Anbieter oder Betreiber verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf
            mögliche Rechtsverstöße überprüft; rechtswidrige Inhalte waren nicht erkennbar.
          </p>
          <p>
            Eine permanente inhaltliche Kontrolle der verlinkten Seiten ist ohne konkrete Anhaltspunkte einer Rechtsverletzung nicht zumutbar.
            Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Links umgehend entfernen.
          </p>
        </LegalCard>

        <LegalCard title="Urheberrecht" delay={0}>
          <p>
            Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die
            Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der
            schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
          </p>
          <p>
            Soweit die Inhalte auf dieser Seite nicht vom Betreiber erstellt wurden, werden die Urheberrechte Dritter beachtet. Sollten Sie
            trotzdem auf eine Urheberrechtsverletzung aufmerksam werden, bitten wir um einen entsprechenden Hinweis.
          </p>
        </LegalCard>

        <LegalCard title="Verbraucherstreitbeilegung" delay={100}>
          <p>Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>
        </LegalCard>
      </div>

      <CtaBanner title="Fragen? Wir sind für Sie da" text="Rufen Sie uns an oder schreiben Sie uns — wir melden uns innerhalb von 24 Stunden." />
    </PageShell>
  );
}
