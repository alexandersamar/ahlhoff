import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import Button from "@/components/Button";
import PageShell from "@/components/PageShell";
import { RATING } from "@/lib/firm";
import { ROUTES } from "@/lib/routes";

/*
 * TEST PAGE (not linked, noindex): 10 design variants for the closing CTA banner (CtaBanner), built from homepage parts
 * only (blue form box, Über uns photo / cut-out / dark background, form step badges, stars + rating, buttons). Ideas from
 * the Zypern, BeKa, immobilien-nagel and gvg Figma files. Delete this folder before launch.
 */
export const metadata: Metadata = { title: "Test – CTA-Banner", robots: { index: false, follow: false } };

const TITLE = "Fragen? Wir sind für Sie da";

/**
 * Phone pill with the homepage phone button's icon (Kooperationsschritte): on light backgrounds the blue icon that
 * cross-fades to red-dark on hover (exactly the homepage button); on blue the white version of the same icon.
 */
function PhonePill({ dark = false }: { dark?: boolean }) {
  return (
    <a
      href="tel:+49303069850"
      className={`group/phone flex items-center justify-center gap-[10px] rounded-pill border px-[34px] py-[14px] text-lead leading-[30px] font-bold whitespace-nowrap transition-colors ${
        dark
          ? "border-blue/40 bg-blue/[0.01] text-blue backdrop-blur-glass hover:border-red-dark/40 hover:bg-red-dark/5 hover:text-red-dark"
          : "border-white/40 text-white hover:border-white hover:bg-white/10"
      }`}
    >
      {dark ? (
        <span className="relative size-5 shrink-0">
          <Image src="/images/process/icon-phone-hover.svg" alt="" width={20} height={20} className="absolute inset-0" />
          <Image src="/images/process/icon-phone.svg" alt="" width={20} height={20} className="absolute inset-0 transition-opacity group-hover/phone:opacity-0" />
        </span>
      ) : (
        <Image src="/images/social/phone.svg" alt="" width={20} height={20} className="shrink-0" />
      )}
      (030) 306985-0
    </a>
  );
}

const Stars = () => <Image src="/images/hero/stars.svg" alt="" width={85} height={15} />;

/** rating row (Kontakt page style): stars · 5.0/5 · text, one baseline */
function Rating({ light = false, className = "" }: { light?: boolean; className?: string }) {
  return (
    <p className={`flex flex-wrap items-baseline gap-x-[10px] gap-y-1 ${className}`}>
      <Stars />
      <span className={`text-[max(18px,round(calc(var(--ts)*24px),1px))] leading-[max(22px,round(calc(var(--ts)*30px),2px))] tracking-[-0.05em] ${light ? "text-white" : "text-dark"}`}>
        {RATING}
      </span>
      <span className={`text-[14px] leading-5 ${light ? "text-white/60" : "text-dark/60"}`}>Bewertung unserer Mandanten</span>
    </p>
  );
}

/** white dash list (the homepage list dash, white on blue) */
function DashList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-[10px]">
      {items.map((i) => (
        <li key={i} className="flex gap-[14px] leading-[26px] tracking-[-0.03em] text-white/90">
          <span aria-hidden className="mt-[12.25px] h-[1.5px] w-3 shrink-0 bg-white" />
          {i}
        </li>
      ))}
    </ul>
  );
}

const H = ({ children, light = true, className = "" }: { children: ReactNode; light?: boolean; className?: string }) => (
  <h2 className={`font-display text-h3-lg font-bold uppercase ${light ? "text-white" : "text-dark"} ${className}`}>{children}</h2>
);

function Variant({ n, title, note, children, bleed }: { n: number | string; title: string; note: string; children: ReactNode; bleed?: boolean }) {
  return (
    <section aria-labelledby={`v${n}`} className="border-t border-dark/10 py-(--hg)">
      <header className="container-site mb-(--hg) flex flex-col gap-1">
        <h2 id={`v${n}`} className="text-[18px] leading-[24px] font-extrabold tracking-[-0.05em] text-blue 2xl:text-[20px] 2xl:leading-[26px]">
          Variante {n} — {title}
        </h2>
        <p className="text-[14px] leading-5 text-dark/60">{note}</p>
      </header>
      {bleed ? children : <div className="container-site">{children}</div>}
    </section>
  );
}


const PROMISES = ["Kostenloses Erstgespräch", "Unverbindlich und vertraulich", "Rückmeldung innerhalb von 24 Stunden"];

/** Variant 1 (Zypern): partner photo left, blue panel right; `list` = the promises block being compared */
function V1({ list }: { list: ReactNode }) {
  return (
    <div className="grid lg:grid-cols-2">
      <div className="relative min-h-[280px] lg:min-h-0">
        <Image src="/images/about/office.jpg" alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-[50%_20%]" />
      </div>
      <div className="flex flex-col gap-5 bg-blue p-[30px] md:p-10 2xl:p-[60px]">
        <H>{TITLE}</H>
        {list}
        <div className="flex flex-wrap gap-[10px] pt-[10px]">
          <Button href={ROUTES.kontakt}>Erstgespräch vereinbaren</Button>
          <PhonePill />
        </div>
        <Rating light />
      </div>
    </div>
  );
}

export default function CtaVariantenPage() {
  return (
    <PageShell>
      <div className="container-site pt-[110px] pb-(--hg) md:pt-[140px] lg:pt-[190px] 2xl:pt-[210px]">
        <h1 className="font-display text-h2 font-bold uppercase">
          Test: <span className="text-blue">CTA-Banner</span>
        </h1>
        <p className="mt-[10px] max-w-[760px] text-lead text-dark/80 max-xl:text-[16px] max-xl:leading-[24px]">
          Variante 1 mit Telefon-Icon im Button und fünf Versionen für die Liste der drei Versprechen (1a–1e).
        </p>
      </div>

      <Variant n={1} title="Aktuelle Liste (Striche)" note="Zum Vergleich: die Striche wie in den Spezialgebiete-Karten, in Weiß.">
        <V1 list={<DashList items={PROMISES} />} />
      </Variant>

      {/* 1a — form checkboxes */}
      <Variant n="1a" title="Häkchen wie im Formular" note="Die angehakte Checkbox des Kontaktformulars (Weiß 20 % + Häkchen) vor jedem Punkt, Text 18/24 fett.">
        <V1
          list={
            <ul className="flex flex-col gap-[10px]">
              {PROMISES.map((p) => (
                <li key={p} className="flex items-center gap-[14px] text-[18px] leading-[24px] font-bold tracking-[-0.05em] text-white">
                  <Image src="/images/contact/check.svg" alt="" width={24} height={24} className="shrink-0" />
                  {p}
                </li>
              ))}
            </ul>
          }
        />
      </Variant>

      {/* 1b — numbered with the form step badges */}
      <Variant n="1b" title="Nummeriert mit den Schritt-Kreisen des Formulars" note="01 · 02 · 03 im Stil der Formular-Schritte — liest sich wie ein kleiner Ablauf.">
        <V1
          list={
            <ol className="flex flex-col gap-[10px]">
              {PROMISES.map((p, i) => (
                <li key={p} className="flex items-center gap-4 text-[18px] leading-[24px] font-bold tracking-[-0.05em] text-white">
                  <span className="grid size-10 shrink-0 place-items-center rounded-pill border border-white/20 bg-blue text-lead leading-5 font-bold tracking-[-0.05em] text-white shadow-button-inset">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {p}
                </li>
              ))}
            </ol>
          }
        />
      </Variant>

      {/* 1c — chips */}
      <Variant n="1c" title="Chips in einer Reihe" note="Die drei Punkte als Chips wie der Hero-Untertitel („Steuerberatungsgesellschaft · Berlin“) — kompakt, umbrechend.">
        <V1
          list={
            <ul className="flex flex-wrap gap-[10px]">
              {PROMISES.map((p) => (
                <li key={p} className="flex items-center gap-2 border border-white/20 bg-white/10 px-[15px] py-[7px] text-label text-white uppercase">
                  <Image src="/images/hero/circle.svg" alt="" width={6} height={6} className="shrink-0 brightness-0 invert" />
                  {p}
                </li>
              ))}
            </ul>
          }
        />
      </Variant>

      {/* 1d — info cells like the hero info bar */}
      <Variant n="1d" title="Drei Kennzahlen wie die Hero-Infoleiste" note="Kurz und groß: „Kostenlos“, „Unverbindlich“, „24 h“ im Stil der Infoleiste der Startseite, getrennt durch Linien.">
        <V1
          list={
            <ul className="grid border-y border-white/20 sm:grid-cols-3">
              {[
                ["Kostenlos", "Erstgespräch"],
                ["Unverbindlich", "und vertraulich"],
                ["24 h", "bis zur Rückmeldung"],
              ].map(([t, x], i) => (
                <li key={t} className={`flex flex-col gap-1 py-5 sm:px-5 ${i > 0 ? "border-white/20 max-sm:border-t sm:border-l" : "sm:pl-0"}`}>
                  <span className="text-[max(18px,round(calc(var(--ts)*24px),1px))] leading-[max(22px,round(calc(var(--ts)*30px),2px))] font-light tracking-[-0.05em] text-white">{t}</span>
                  <span className="font-light text-white/60">{x}</span>
                </li>
              ))}
            </ul>
          }
        />
      </Variant>

      {/* 1e — rows with dividers */}
      <Variant n="1e" title="Zeilen mit Trennlinien" note="Jeder Punkt eine Zeile mit kurzer Erklärung, getrennt durch die feinen Linien der Zitatkarte — mehr Inhalt, ruhig gesetzt.">
        <V1
          list={
            <dl className="flex flex-col">
              {[
                ["Kostenlos", "Das Erstgespräch kostet Sie nichts."],
                ["Unverbindlich", "Sie entscheiden danach in Ruhe."],
                ["24 Stunden", "So schnell melden wir uns zurück."],
              ].map(([t, x]) => (
                <div key={t} className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1 border-b border-white/10 py-[14px] first:border-t">
                  <dt className="text-[18px] leading-[24px] font-bold tracking-[-0.05em] text-white">{t}</dt>
                  <dd className="text-[14px] leading-5 text-white/60">{x}</dd>
                </div>
              ))}
            </dl>
          }
        />
      </Variant>
      <div className="pb-[calc(var(--vs)*120px)]" />
    </PageShell>
  );
}
