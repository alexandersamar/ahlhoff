import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import CtaBanner from "@/components/CtaBanner";
import { PageHeader } from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import Prose from "@/components/Prose";
import { revealDelay } from "@/lib/reveal";
import { CARD } from "@/lib/styles";

export const metadata: Metadata = {
  title: "Impressum – Dr. Ahlhoff GmbH",
  description: "Impressum der Dr. Ahlhoff GmbH, Steuerberatungsgesellschaft Treuhandgesellschaft, Kaiserdamm 31, 14057 Berlin.",
  alternates: { canonical: "/impressum/", languages: { de: "/impressum/", en: "/en/legal-notice/" } },
};

/*
 * Text = the current site's Impressum (ahlhoff.de/impressum) VERBATIM — the client's own legal text, not rewritten by us
 * (client's decision). Only the layout is new (cards). The image credits ("Bildnachweis") of the old site are not taken
 * over: they list the old site's photos.
 * TODO (client / lawyer): the old text is outdated in places — § 5 TMG / §§ 7–10 TMG (TMG replaced by the DDG on
 * 14.05.2024), StBGebV (now StBVV), EU ODR platform (closed 20.07.2025); "Vertreten durch" vs. the managing directors
 * named on the new site; USt-IdNr. / Berufshaftpflicht; image credits for the new photos.
 */

const CONTACTS = [
  { label: "Telefon", value: "(030) 306985 – 0", href: "tel:+49303069850", icon: "/images/social/phone.svg" },
  { label: "E-Mail", value: "email@ahlhoff.de", href: "mailto:email@ahlhoff.de", icon: "/images/social/mail.svg" },
];

/** One legal section as a card: heading + text in the prose style. */
function LegalCard({ title, children, delay, wide }: { title: ReactNode; children: ReactNode; delay: number; wide?: boolean }) {
  return (
    <section className={`${CARD} p-[30px] md:p-10 ${wide ? "lg:col-span-2" : ""}`} data-reveal style={revealDelay(delay)}>
      <Prose>
        <h2>{title}</h2>
        {children}
      </Prose>
    </section>
  );
}

export default function ImpressumPage() {
  return (
    <PageShell>
      <PageHeader eyebrow="Rechtliches" title="Impressum" />

      <div className="container-site grid gap-[10px] pb-[calc(var(--vs)*60px)] lg:grid-cols-2">
        {/* "Angaben gemäß § 5 TMG" + "Kontakt": the highlighted card */}
        {/* two groups (address, contact) 30 apart, 20 inside */}
        <section className="flex flex-col gap-[30px] bg-blue p-[30px] text-white md:p-10" data-reveal>
          <div className="flex flex-col gap-5">
            <h2 className="font-display text-h3 font-bold uppercase">Angaben gemäß § 5 TMG</h2>
            <p className="leading-[26px] tracking-[-0.03em] text-white/80 xl:text-[18px]">
              <strong className="text-white">Dr. Ahlhoff GmbH, Steuerberatungsgesellschaft Treuhandgesellschaft</strong>
              <br />
              Kaiserdamm 31
              <br />
              14057 Berlin
            </p>
            <p className="leading-[26px] tracking-[-0.03em] text-white/80 xl:text-[18px]">
              Handelsregister: HRB10855
              <br />
              Registergericht: Amtsgericht Charlottenburg
            </p>
            <p className="leading-[26px] tracking-[-0.03em] text-white/80 xl:text-[18px]">
              <strong className="text-white">Vertreten durch:</strong>
              <br />
              Dr. Jürgen Ahlhoff
            </p>
          </div>
          <div className="flex flex-col gap-5">
            <h2 className="font-display text-h3 font-bold uppercase">Kontakt</h2>
            <ul className="flex flex-col gap-4">
              {CONTACTS.map((c) => (
                <li key={c.label}>
                  <a href={c.href} className="group flex items-center gap-4">
                    {/* 52 like the Kontakt cards / Team LinkedIn button; background = the form's active step number (blue + inner shadow) */}
                    <span className="grid size-[52px] shrink-0 place-items-center rounded-full bg-blue shadow-button-inset transition-[background-color,box-shadow] group-hover:bg-red-dark group-hover:shadow-button-inset-hover">
                      <Image src={c.icon} alt="" width={20} height={20} />
                    </span>
                    <span className="flex flex-col">
                      <span className="text-[14px] leading-5 text-white/60">{c.label}:</span>
                      <span className="font-bold transition-colors group-hover:text-white/80">{c.value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <LegalCard title="Berufsbezeichnung und berufsrechtliche Regelungen" delay={100}>
          <p>
            Berufsbezeichnung: Steuerberater
            <br />
            Zuständige Kammer: Steuerberater Kammer Berlin
            <br />
            Verliehen durch: Deutschland
          </p>
          <p>Es gelten folgende berufsrechtliche Regelungen:</p>
          <ol className="list-none">
            <li>Steuerberatungsgesetz StBerG</li>
            <li>Durchführungsverordnungen zum Steuerberatungsgesetz DVStB</li>
            <li>Berufsordnung BOStB</li>
            <li>Steuerberatergebührenverordnung StBGebV</li>
          </ol>
          <p>
            Regelungen einsehbar unter:
            <br />
            <a href="https://www.bstbk.de/de/" target="_blank" rel="noopener noreferrer">
              https://www.bstbk.de/de/
            </a>
          </p>
        </LegalCard>

        <LegalCard title="EU-Streitschlichtung" delay={0}>
          <p>
            Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:{" "}
            <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noopener noreferrer">
              https://ec.europa.eu/consumers/odr
            </a>
            .
          </p>
          <p>Unsere E-Mail-Adresse finden Sie oben im Impressum.</p>
        </LegalCard>

        <LegalCard title="Verbraucher­streit­beilegung/Universal­schlichtungs­stelle" delay={100}>
          <p>Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>
        </LegalCard>

        <LegalCard title="Haftung für Inhalte" delay={0}>
          <p>
            Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen
            verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte
            fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
          </p>
          <p>
            Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon
            unberührt. Eine diesbezügliche Haftung ist jedoch erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich.
            Bei Bekanntwerden von entsprechenden Rechtsverletzungen werden wir diese Inhalte umgehend entfernen.
          </p>
        </LegalCard>

        <LegalCard title="Haftung für Links" delay={100}>
          <p>
            Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für
            diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder
            Betreiber der Seiten verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße
            überprüft. Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung nicht erkennbar.
          </p>
          <p>
            Eine permanente inhaltliche Kontrolle der verlinkten Seiten ist jedoch ohne konkrete Anhaltspunkte einer Rechtsverletzung nicht
            zumutbar. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Links umgehend entfernen.
          </p>
        </LegalCard>

        <LegalCard title="Urheberrecht" delay={0} wide>
          <p>
            Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die
            Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der
            schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers. Downloads und Kopien dieser Seite sind nur für den privaten,
            nicht kommerziellen Gebrauch gestattet.
          </p>
          <p>
            Soweit die Inhalte auf dieser Seite nicht vom Betreiber erstellt wurden, werden die Urheberrechte Dritter beachtet. Insbesondere
            werden Inhalte Dritter als solche gekennzeichnet. Sollten Sie trotzdem auf eine Urheberrechtsverletzung aufmerksam werden, bitten
            wir um einen entsprechenden Hinweis. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Inhalte umgehend entfernen.
          </p>
        </LegalCard>
      </div>

      <CtaBanner
        title="Fragen? Wir sind für Sie da"
        text={
          <>
            Rufen Sie uns an oder schreiben Sie uns.
            <br />
            Wir melden uns innerhalb von 24&nbsp;Stunden.
          </>
        }
      />
    </PageShell>
  );
}
