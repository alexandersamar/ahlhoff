import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import ContactStrip, { CONTACT_ITEMS, type ContactItem } from "@/components/ContactStrip";
import InfoBar from "@/components/InfoBar";
import PageShell from "@/components/PageShell";
import { RATING as FIRM_RATING } from "@/lib/firm";
import { CARD } from "@/lib/styles";
import OpenStatus from "./OpenStatus";

/*
 * TEST PAGE (not linked, noindex): 10 ways to show the office hours + the rating on the Kontakt page, for the client to
 * pick from. Delete this folder before launch. Rating as on the homepage hero ("5.0/5", star export, no source named);
 * hours from the firm's profile: Mo–Do 08:00–16:30, Fr 08:00–16:00. No clock icon exists in Figma yet — a dashed
 * circle marks where it would go.
 */
export const metadata: Metadata = { title: "Test – Kontakt: Bürozeiten & Bewertung", robots: { index: false, follow: false } };

const RATING = FIRM_RATING;
const HOURS_SHORT = "Mo–Do 08:00–16:30 · Fr 08:00–16:00";
const [PHONE, MAIL, ADDRESS] = CONTACT_ITEMS;

const Stars = ({ className = "" }: { className?: string }) => (
  <Image src="/images/hero/stars.svg" alt="" width={85} height={15} className={className} />
);

/** rating line: stars + "5.0/5", label size (14/20) */
function RatingLine({ className = "" }: { className?: string }) {
  return (
    <p className={`flex flex-wrap items-center justify-center gap-x-[10px] gap-y-1 text-[14px] leading-5 text-dark/60 ${className}`}>
      <Stars />
      <span>
        <strong className="font-bold text-dark">{RATING}</strong> Bewertung unserer Mandanten
      </span>
    </p>
  );
}

/** the Kontakt page's title block, smaller copy for the variants */
function Intro({ children }: { children?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-[10px] text-center">
      <p className="flex items-center gap-[10px] text-label font-bold text-blue uppercase">
        <span aria-hidden className="h-px w-5 bg-current" />
        Kontakt
      </p>
      <p className="font-display text-h3-lg font-bold uppercase">
        Kostenloses <span className="text-blue">Erstgespräch</span> sichern
      </p>
      <p className="max-w-[760px] text-lead tracking-[-0.03em] text-dark/80 max-xl:text-[16px] max-xl:leading-[24px]">
        Im Erstgespräch ordnen wir Ihre Situation ein und zeigen, wo steuerliches Potenzial liegt.{" "}
        <span className="font-semibold text-dark">Wir melden uns innerhalb von 24 Stunden.</span>
      </p>
      {children}
    </div>
  );
}

function Variant({ n, title, note, children }: { n: number; title: string; note: string; children: ReactNode }) {
  return (
    <section aria-labelledby={`v${n}`} className="border-t border-dark/10 py-(--hg)">
      <div className="container-site flex flex-col gap-(--hg)">
        <header className="flex flex-col gap-1">
          <h2 id={`v${n}`} className="text-[18px] leading-[24px] font-extrabold tracking-[-0.05em] text-blue 2xl:text-[20px] 2xl:leading-[26px]">
            Variante {n} — {title}
          </h2>
          <p className="text-[14px] leading-5 text-dark/60">{note}</p>
        </header>
        {children}
      </div>
    </section>
  );
}

const HOURS_ITEM: ContactItem = { label: "Bürozeiten", value: "Mo–Do 08:00–16:30", note: "Fr 08:00–16:00 · Sa/So geschlossen" };

export default function KontaktVariantenPage() {
  return (
    <PageShell>
      <div className="container-site pt-[110px] pb-(--hg) md:pt-[140px] lg:pt-[190px] 2xl:pt-[210px]">
        <h1 className="font-display text-h2 font-bold uppercase">
          Test: <span className="text-blue">Bürozeiten &amp; Bewertung</span>
        </h1>
        <p className="mt-[10px] max-w-[760px] text-lead text-dark/80 max-xl:text-[16px] max-xl:leading-[24px]">
          11 Varianten für die Kontaktseite. Bewertung wie auf der Startseite (5.0/5, ohne Quelle). Die gestrichelten Kreise
          markieren ein Uhr-Icon, das im Figma noch fehlt.
        </p>
      </div>

      {/* 1 */}
      <Variant n={1} title="Bewertung unter dem Intro, Bürozeiten in der Telefon-Karte" note="Am unauffälligsten: eine Zeile mehr unter dem Text, die Zeiten dort, wo man anruft.">
        <Intro>
          <RatingLine className="mt-[10px]" />
        </Intro>
        <ContactStrip items={[{ ...PHONE, note: HOURS_SHORT }, MAIL, ADDRESS]} />
      </Variant>

      {/* 2 */}
      <Variant n={2} title="Vierte Karte „Bürozeiten“" note="Zeiten gleichwertig neben Telefon, E-Mail, Adresse; 4 in einer Reihe ab 1180, 2×2 auf 960.">
        <Intro>
          <RatingLine className="mt-[10px]" />
        </Intro>
        <ContactStrip items={[PHONE, MAIL, ADDRESS, HOURS_ITEM]} className="lg:grid-cols-2 xl:grid-cols-4" />
      </Variant>

      {/* 3 */}
      <Variant n={3} title="Zwei Chips unter dem Intro" note="Bewertung und Zeiten als Chips im Stil des Hero-Untertitels („Steuerberatungsgesellschaft · Berlin-Charlottenburg“).">
        <Intro>
          <div className="mt-[10px] flex flex-wrap justify-center gap-[10px]">
            <span className="flex items-center gap-[10px] border border-blue/40 px-[15px] py-[7px] text-label text-blue uppercase">
              <Stars /> {RATING}
            </span>
            <span className="flex items-center gap-[10px] border border-blue/40 px-[15px] py-[7px] text-label text-blue uppercase">{HOURS_SHORT}</span>
          </div>
        </Intro>
        <ContactStrip />
      </Variant>

      {/* 4 */}
      <Variant n={4} title="Live-Status „Jetzt erreichbar“" note="Die Telefon-Karte zeigt, ob gerade geöffnet ist (Berliner Zeit) — bis wann bzw. ab wann.">
        <Intro>
          <RatingLine className="mt-[10px]" />
        </Intro>
        <ContactStrip items={[{ ...PHONE, note: <OpenStatus /> }, MAIL, ADDRESS]} />
        <div className="flex flex-col gap-5">
          <p className="text-[14px] leading-5 text-dark/60">Alle Zustände der Telefon-Karte (fest auf den jeweiligen Zeitpunkt gestellt):</p>
          <ContactStrip
            className="md:grid-cols-2 xl:grid-cols-4"
            items={[
              ["Mo 07:30", "2026-10-19T07:30:00+02:00"],
              ["Mo 10:00", "2026-10-19T10:00:00+02:00"],
              ["Mo 16:30", "2026-10-19T16:30:00+02:00"],
              ["Fr 15:00", "2026-10-23T15:00:00+02:00"],
              ["Fr 16:10", "2026-10-23T16:10:00+02:00"],
              ["Sa 11:00", "2026-10-24T11:00:00+02:00"],
              ["So 20:00", "2026-10-25T20:00:00+01:00"],
            ].map(([when, iso]) => ({ ...PHONE, label: `Telefon — ${when}`, href: undefined, note: <OpenStatus at={iso} /> }))}
          />
        </div>
      </Variant>

      {/* 5 */}
      <Variant n={5} title="Blaue Info-Leiste wie im Hero der Startseite" note="Statt der Karten die Hero-Leiste: Telefon, E-Mail, Bürozeiten, 5.0/5 mit Sternen.">
        <Intro />
        <InfoBar
          items={[
            { title: "(030) 306985-0", text: "Telefon", icon: "/images/social/phone.svg" },
            { title: "email@ahlhoff.de", text: "E-Mail", icon: "/images/social/mail.svg" },
            { title: "Mo–Do 08–16:30", text: "Fr 08:00–16:00", icon: "/images/social/location.svg" },
            { title: RATING, text: "5 von 5 Sternen", icon: "/images/hero/icon-star.svg", rating: true },
          ]}
        />
        <p className="-mt-5 text-[13px] leading-[18px] text-dark/60">(Drittes Icon = Platzhalter, bis ein Uhr-Icon im Figma da ist.)</p>
      </Variant>

      {/* 6 */}
      <Variant n={6} title="In der Karte des Ansprechpartners" note="Bewertung und Zeiten direkt bei der Person — „wann erreiche ich ihn“.">
        <Intro />
        <div className="grid gap-(--hg) lg:grid-cols-2">
          <figure className={`${CARD} flex flex-col gap-[30px] p-[30px] sm:flex-row`}>
            <span className="relative size-[140px] shrink-0 overflow-hidden rounded-full max-sm:self-center lg:max-xl:size-[100px]">
              <span className="absolute" style={{ width: "373.051%", height: "278.513%", left: "-131.416%", top: "-30.656%" }}>
                <Image src="/images/team/karsten-ahlhoff.jpg" alt="Karsten Ahlhoff" fill sizes="530px" />
              </span>
              <span aria-hidden className="absolute inset-0 rounded-full border border-blue-light-new" />
            </span>
            <div className="flex min-w-0 flex-1 flex-col gap-5">
              <div className="flex flex-col gap-1">
                <span className="text-[18px] leading-[26px] font-bold 2xl:text-[20px]">Karsten Ahlhoff</span>
                <span className="text-[13px] leading-[18px] text-dark/60">Geschäftsführer &amp; Steuerberater</span>
              </div>
              <div aria-hidden className="h-px w-full bg-dark/10" />
              <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-[10px] text-[14px] leading-5">
                <dt className="text-dark/60">Bewertung</dt>
                <dd className="flex items-center gap-[10px] font-bold">
                  <Stars /> {RATING}
                </dd>
                <dt className="text-dark/60">Mo–Do</dt>
                <dd className="font-bold">08:00–16:30</dd>
                <dt className="text-dark/60">Fr</dt>
                <dd className="font-bold">08:00–16:00</dd>
              </dl>
            </div>
          </figure>
          <div className="grid min-h-[200px] place-items-center bg-blue text-white/60">Formular</div>
        </div>
      </Variant>

      {/* 7 */}
      <Variant n={7} title="Wochentabelle als Karte, Bewertung im Formular-Kopf" note="Alle Tage auf einen Blick; die Bewertung dort, wo man sich entscheidet.">
        <Intro />
        <div className="grid gap-(--hg) lg:grid-cols-2">
          <div className={`${CARD} flex flex-col gap-5 p-[30px]`}>
            <p className="flex items-center gap-[10px] text-label font-bold text-blue uppercase">
              <span aria-hidden className="h-px w-5 bg-current" />
              Bürozeiten
            </p>
            <dl className="grid grid-cols-[1fr_auto] gap-y-[10px] text-body leading-[26px]">
              {[
                ["Montag", "08:00–16:30"],
                ["Dienstag", "08:00–16:30"],
                ["Mittwoch", "08:00–16:30"],
                ["Donnerstag", "08:00–16:30"],
                ["Freitag", "08:00–16:00"],
                ["Samstag – Sonntag", "geschlossen"],
              ].map(([d, t]) => (
                <div key={d} className="contents">
                  <dt className="text-dark/60">{d}</dt>
                  <dd className={`text-right font-bold ${t === "geschlossen" ? "text-dark/40" : ""}`}>{t}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="flex flex-col gap-[10px] bg-blue p-[30px] text-white md:p-10">
            <p className="font-display text-h3 font-semibold">Rückruf anfragen</p>
            <p className="flex items-center gap-[10px] text-[14px] leading-5 text-white/80">
              <Stars /> <strong className="text-white">{RATING}</strong> von unseren Mandanten
            </p>
            <p className="text-white/40">… Formularfelder …</p>
          </div>
        </div>
      </Variant>

      {/* 8 */}
      <Variant n={8} title="Kennzahlen-Reihe" note="Wie „Zahlen, die für sich sprechen“ (Über uns): Bewertung, Bürozeiten, Rückmeldung, Erfahrung.">
        <Intro />
        <ul className="grid gap-[10px] sm:grid-cols-2 xl:grid-cols-4">
          {[
            { v: RATING, l: "Bewertung unserer Mandanten", stars: true },
            { v: "Mo–Fr", l: "ab 08:00 Uhr für Sie da" },
            { v: "24 h", l: "bis zur Rückmeldung" },
            { v: "45+", l: "Jahre Kanzleierfahrung" },
          ].map((s) => (
            <li key={s.l} className={`${CARD} flex flex-col items-center gap-[10px] p-[30px] text-center`}>
              <span className="text-stat font-bold text-blue">{s.v}</span>
              {s.stars && <Stars />}
              <span className="text-[16px] leading-[22px] text-dark/60">{s.l}</span>
            </li>
          ))}
        </ul>
      </Variant>

      {/* 9 */}
      <Variant n={9} title="Zeiten als Karte auf der Karte" note="Adresse + Zeiten als kleine Karte über der Landkarte (wie die Standort-Marke bei immobilien-nagel).">
        <Intro>
          <RatingLine className="mt-[10px]" />
        </Intro>
        <div className="relative h-[400px] overflow-hidden lg:h-[calc(var(--s)*458px)]">
          <Image src="/images/contact/map.jpg" alt="" fill sizes="100vw" className="object-cover" />
          <div className="absolute top-5 left-5 flex max-w-[300px] flex-col gap-[10px] bg-white p-5 shadow-3">
            <span className="text-[18px] leading-[24px] font-bold tracking-[-0.05em]">Kaiserdamm 31, 14057 Berlin</span>
            <span className="text-[14px] leading-5 text-dark/60">
              Mo–Do 08:00–16:30
              <br />
              Fr 08:00–16:00
            </span>
          </div>
        </div>
      </Variant>

      {/* 10 */}
      <Variant n={10} title="Eine Zeile unter den Kontaktkarten" note="Alles Zusätzliche in einer ruhigen Zeile unter den Karten; das Intro bleibt unverändert.">
        <Intro />
        <div className="flex flex-col gap-5">
          <ContactStrip />
          <p className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[14px] leading-5 text-dark/60">
            <span>
              <strong className="font-bold text-dark">Bürozeiten</strong> {HOURS_SHORT}
            </span>
            <span aria-hidden className="h-px w-3 bg-current" />
            <span className="flex items-center gap-[10px]">
              <Stars /> <strong className="font-bold text-dark">{RATING}</strong>
            </span>
          </p>
        </div>
      </Variant>

      {/* 11 */}
      <Variant n={11} title="Hybrid: Bewertung unter dem Intro, Bürozeiten als ruhige Zeile unter den Karten" note="Vertrauen auf dem ersten Blick (wie Variante 1), die Zeiten getrennt davon ruhig unter den Kontakten (wie Variante 10).">
        <Intro>
          {/* one row like variant 1 (stars · 5.0/5 · text), sizes from the homepage hero rating item: "5.0/5" = info-bar title
              (24/30, 18/22 below 1180), text 14/20; weight 400, all on one baseline (stars sit on it) */}
          <p className="mt-[10px] flex flex-wrap items-baseline justify-center gap-x-[10px] gap-y-1">
            <Stars />
            <span className="text-[max(18px,round(calc(var(--ts)*24px),1px))] leading-[max(22px,round(calc(var(--ts)*30px),2px))] tracking-[-0.05em] text-dark">
              {RATING}
            </span>
            <span className="text-[14px] leading-5 text-dark/60">Bewertung unserer Mandanten</span>
          </p>
        </Intro>
        <div className="flex flex-col gap-5">
          <ContactStrip />
          <p className="text-center text-[14px] leading-5 text-dark/60">
            <strong className="font-bold text-dark">Bürozeiten</strong> {HOURS_SHORT}
          </p>
        </div>
      </Variant>
    </PageShell>
  );
}
