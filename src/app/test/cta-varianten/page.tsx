import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import Button from "@/components/Button";
import CtaBanner from "@/components/CtaBanner";
import PageShell from "@/components/PageShell";
import { OFFICE_HOURS, RATING } from "@/lib/firm";
import { ROUTES } from "@/lib/routes";
import { CARD } from "@/lib/styles";

/*
 * TEST PAGE (not linked, noindex): 10 design variants for the closing CTA banner (CtaBanner), built from homepage parts
 * only (blue form box, Über uns photo / cut-out / dark background, form step badges, stars + rating, buttons). Ideas from
 * the Zypern, BeKa, immobilien-nagel and gvg Figma files. Delete this folder before launch.
 */
export const metadata: Metadata = { title: "Test – CTA-Banner", robots: { index: false, follow: false } };

const TITLE = "Fragen? Wir sind für Sie da";
const TEXT = "Rufen Sie uns an oder schreiben Sie uns — wir melden uns innerhalb von 24 Stunden.";

/** white outline pill with the phone number (as in the current banner) */
function PhonePill({ dark = false }: { dark?: boolean }) {
  return (
    <a
      href="tel:+49303069850"
      className={`flex items-center justify-center gap-[10px] rounded-pill border px-[34px] py-[14px] text-lead leading-[30px] font-bold whitespace-nowrap transition-colors ${
        dark ? "border-blue/40 text-blue hover:border-red-dark/40 hover:bg-red-dark/5 hover:text-red-dark" : "border-white/40 text-white hover:border-white hover:bg-white/10"
      }`}
    >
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
const P = ({ children, light = true, className = "" }: { children: ReactNode; light?: boolean; className?: string }) => (
  <p className={`text-lead font-light tracking-[-0.03em] max-xl:text-[16px] max-xl:leading-[24px] ${light ? "text-white/80" : "text-dark/80"} ${className}`}>{children}</p>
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

const STEP = "grid size-10 shrink-0 place-items-center rounded-pill bg-blue text-lead leading-5 font-bold tracking-[-0.05em] text-white shadow-button-inset";

export default function CtaVariantenPage() {
  return (
    <PageShell>
      <div className="container-site pt-[110px] pb-(--hg) md:pt-[140px] lg:pt-[190px] 2xl:pt-[210px]">
        <h1 className="font-display text-h2 font-bold uppercase">
          Test: <span className="text-blue">CTA-Banner</span>
        </h1>
        <p className="mt-[10px] max-w-[760px] text-lead text-dark/80 max-xl:text-[16px] max-xl:leading-[24px]">
          10 Varianten für den Abschluss-Banner (Impressum, Datenschutz, Blog). Oben zum Vergleich der aktuelle Banner.
        </p>
      </div>

      <section className="border-t border-dark/10 pt-(--hg)">
        <p className="container-site mb-5 text-[18px] leading-[24px] font-extrabold tracking-[-0.05em] text-dark/60">Aktuell</p>
        <CtaBanner title={TITLE} text={TEXT} />
      </section>

      {/* 1 — Zypern: photo + blue panel with checklist and rating */}
      <Variant n={1} title="Foto + blaues Panel mit Checkliste (wie Zypern)" note="Links das Über-uns-Foto der Partner, rechts Titel, drei Versprechen, Buttons und Bewertung.">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-[280px] lg:min-h-0">
            <Image src="/images/about/office.jpg" alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-[50%_20%]" />
          </div>
          <div className="flex flex-col gap-5 bg-blue p-[30px] md:p-10 2xl:p-[60px]">
            <H>{TITLE}</H>
            <DashList items={["Kostenloses Erstgespräch", "Unverbindlich und vertraulich", "Rückmeldung innerhalb von 24 Stunden"]} />
            <div className="flex flex-wrap gap-[10px] pt-[10px]">
              <Button href={ROUTES.kontakt}>Erstgespräch vereinbaren</Button>
              <PhonePill />
            </div>
            <Rating light />
          </div>
        </div>
      </Variant>

      {/* 2 — BeKa: cut-out breaking out of the box */}
      <Variant n={2} title="Partner-Freisteller ragt aus dem Banner (wie BeKa)" note="Das Freisteller-Foto aus „Über uns“ steht im Banner und ragt oben heraus; ab 960, darunter ohne Foto.">
        <div className="relative lg:mt-[100px]">
          <div className="relative flex flex-col gap-5 bg-blue p-[30px] md:p-10 lg:min-h-[320px] lg:justify-center lg:pr-[calc(var(--s)*560px)] 2xl:p-[60px] 2xl:pr-[calc(var(--s)*560px)]">
            <H>{TITLE}</H>
            <P>{TEXT}</P>
            <div className="flex flex-wrap gap-[10px] pt-[10px]">
              <Button href={ROUTES.kontakt}>Erstgespräch vereinbaren</Button>
              <PhonePill />
            </div>
          </div>
          <Image
            src="/images/about/team.png"
            alt="Karsten Ahlhoff und Dr. Lars Hemling"
            width={1289}
            height={1600}
            className="pointer-events-none absolute right-[calc(var(--s)*40px)] bottom-0 h-[calc(100%+100px)] w-auto max-w-none max-lg:hidden"
          />
        </div>
      </Variant>

      {/* 3 — dark full-bleed like the Über uns section */}
      <Variant n={3} title="Dunkle Fläche über die ganze Breite (wie „Über uns“)" note="Kein Kasten: eine eigene dunkle Sektion mit dem Über-uns-Hintergrund, zentriert, mit Bewertung." bleed>
        <div className="relative overflow-hidden bg-dark py-[calc(var(--vs)*120px)]">
          <div aria-hidden className="absolute inset-0 opacity-20">
            <Image src="/images/about/bg.jpg" alt="" fill sizes="100vw" className="object-cover" />
          </div>
          <div aria-hidden className="absolute -top-[320px] -left-[320px] size-[800px] rounded-full bg-blue-light-new opacity-40 blur-[250px]" />
          <div className="relative container-site flex flex-col items-center gap-5 text-center">
            <H>{TITLE}</H>
            <P className="max-w-[640px]">{TEXT}</P>
            <div className="flex flex-wrap justify-center gap-[10px] pt-[10px]">
              <Button href={ROUTES.kontakt}>Erstgespräch vereinbaren</Button>
              <PhonePill />
            </div>
            <Rating light className="justify-center" />
          </div>
        </div>
      </Variant>

      {/* 4 — white card with the contact person */}
      <Variant n={4} title="Weiße Karte mit Ansprechpartner" note="Heller Kasten (Kartenfläche der Startseite) mit Foto-Kreis von Karsten Ahlhoff — persönlicher statt plakativ.">
        <div className={`${CARD} flex flex-col items-center gap-[30px] p-[30px] text-center md:p-10 lg:flex-row lg:text-left 2xl:p-[60px]`}>
          <span className="relative size-[140px] shrink-0 overflow-hidden rounded-full">
            <span className="absolute" style={{ width: "373.051%", height: "278.513%", left: "-131.416%", top: "-30.656%" }}>
              <Image src="/images/team/karsten-ahlhoff.jpg" alt="Karsten Ahlhoff" fill sizes="530px" />
            </span>
            <span aria-hidden className="absolute inset-0 rounded-full border border-blue-light-new" />
          </span>
          <div className="flex flex-1 flex-col gap-[10px]">
            <p className="text-label font-bold text-blue uppercase">
              <span aria-hidden className="mr-[10px] inline-block h-px w-5 bg-current align-middle" />
              Ihr persönlicher Ansprechpartner
            </p>
            <H light={false}>{TITLE}</H>
            <P light={false}>{TEXT}</P>
          </div>
          <div className="flex shrink-0 flex-col gap-[10px]">
            <Button href={ROUTES.kontakt}>Erstgespräch vereinbaren</Button>
            <PhonePill dark />
          </div>
        </div>
      </Variant>

      {/* 5 — direct channels inside the banner */}
      <Variant n={5} title="Banner mit direkten Kanälen" note="Statt zwei Buttons drei klickbare Kacheln: Anrufen, E-Mail, Rückruf — jeder Weg mit einem Klick.">
        <div className="flex flex-col gap-(--hg) bg-blue p-[30px] md:p-10 2xl:p-[60px]">
          <div className="flex flex-col gap-[10px]">
            <H>{TITLE}</H>
            <P>{TEXT}</P>
          </div>
          <ul className="grid gap-[10px] md:grid-cols-3">
            {[
              { l: "Anrufen", v: "(030) 306985-0", h: "tel:+49303069850", i: "/images/social/phone.svg" },
              { l: "E-Mail", v: "email@ahlhoff.de", h: "mailto:email@ahlhoff.de", i: "/images/social/mail.svg" },
              { l: "Rückruf", v: "Formular öffnen", h: ROUTES.kontakt, i: "/images/hero/icon-user.svg" },
            ].map((c) => (
              <li key={c.l}>
                <a href={c.h} className="group flex items-center gap-5 border border-white/20 bg-white/10 px-[30px] py-5 transition-colors hover:bg-white/20">
                  <span className="grid size-[52px] shrink-0 place-items-center rounded-full bg-blue shadow-button-inset transition-[background-color,box-shadow] group-hover:bg-red-dark group-hover:shadow-button-inset-hover">
                    <Image src={c.i} alt="" width={20} height={20} className="size-5" />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-body leading-[26px] text-white/60">{c.l}</span>
                    <span className="text-[18px] leading-[24px] font-bold tracking-[-0.05em] text-white 2xl:text-[20px] 2xl:leading-[26px]">{c.v}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Variant>

      {/* 6 — no box, centred on the pattern */}
      <Variant n={6} title="Ohne Kasten, zentriert auf dem Muster" note="Ruhigster Abschluss: große Überschrift wie ein Sektionstitel, Buttons, Bewertung — kein blauer Block.">
        <div className="flex flex-col items-center gap-[10px] text-center">
          <p className="flex items-center gap-[10px] text-label font-bold text-blue uppercase">
            <span aria-hidden className="h-px w-5 bg-current" />
            Kontakt
          </p>
          <h2 className="font-display text-h2 font-bold uppercase">
            Fragen? <span className="text-blue">Wir sind für Sie da</span>
          </h2>
          <P light={false} className="max-w-[640px]">
            {TEXT}
          </P>
          <div className="mt-5 flex flex-wrap justify-center gap-[10px]">
            <Button href={ROUTES.kontakt}>Erstgespräch vereinbaren</Button>
            <PhonePill dark />
          </div>
          <Rating className="mt-[10px] justify-center" />
        </div>
      </Variant>

      {/* 7 — blue over the office photo */}
      <Variant n={7} title="Blau über dem Büro-Foto" note="Der aktuelle Banner, aber das Partner-Foto schimmert durch (Blau 85 %) — mehr Tiefe, gleiche Struktur.">
        <div className="relative overflow-hidden">
          <Image src="/images/about/office.jpg" alt="" fill sizes="100vw" className="object-cover object-[50%_25%]" />
          <div aria-hidden className="absolute inset-0 bg-blue/85" />
          <div className="relative flex flex-col items-center gap-5 px-[30px] py-10 text-center md:p-[60px] lg:flex-row lg:justify-between lg:text-left">
            <div className="flex max-w-[640px] flex-col gap-[10px]">
              <H>{TITLE}</H>
              <P>{TEXT}</P>
            </div>
            <div className="flex shrink-0 flex-wrap justify-center gap-[10px]">
              <Button href={ROUTES.kontakt}>Erstgespräch vereinbaren</Button>
              <PhonePill />
            </div>
          </div>
        </div>
      </Variant>

      {/* 8 — two tiles */}
      <Variant n={8} title="Zwei Kacheln: Rückruf oder direkt anrufen" note="Zwei Wege nebeneinander — blau für den Rückruf, weiß für den direkten Anruf mit Bürozeiten.">
        <div className="grid gap-[10px] lg:grid-cols-2">
          <div className="flex flex-col items-start gap-5 bg-blue p-[30px] md:p-10 2xl:p-[60px]">
            <H>Rückruf anfragen</H>
            <P>Sie schildern kurz Ihr Anliegen — wir melden uns innerhalb von 24 Stunden.</P>
            <Button href={ROUTES.kontakt}>Erstgespräch vereinbaren</Button>
          </div>
          <div className={`${CARD} flex flex-col items-start gap-5 p-[30px] md:p-10 2xl:p-[60px]`}>
            <H light={false}>Lieber direkt anrufen?</H>
            <a href="tel:+49303069850" className="font-display text-h3-lg font-bold text-blue transition-colors hover:text-red-dark">
              (030) 306985-0
            </a>
            <p className="text-[14px] leading-5 text-dark/60">
              <strong className="font-bold text-dark">Bürozeiten</strong> {OFFICE_HOURS}
            </p>
          </div>
        </div>
      </Variant>

      {/* 9 — three steps */}
      <Variant n={9} title="Banner mit drei Schritten" note="Was nach dem Klick passiert, in einer Zeile — mit den Schritt-Nummern des Formulars.">
        <div className="flex flex-col gap-(--hg) bg-blue p-[30px] md:p-10 2xl:p-[60px]">
          <div className="flex flex-col gap-[10px] lg:flex-row lg:items-end lg:justify-between">
            <H>{TITLE}</H>
            <Button href={ROUTES.kontakt} className="self-start lg:self-auto">
              Erstgespräch vereinbaren
            </Button>
          </div>
          <ol className="grid gap-5 md:grid-cols-3">
            {["Anfrage senden oder anrufen", "Rückruf innerhalb von 24 Stunden", "Kostenloses Erstgespräch"].map((s, i) => (
              <li key={s} className="flex items-center gap-4">
                <span className={STEP}>{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[18px] leading-[24px] font-bold tracking-[-0.05em] text-white">{s}</span>
              </li>
            ))}
          </ol>
        </div>
      </Variant>

      {/* 10 — quote */}
      <Variant n={10} title="Zitat als Abschluss" note="Die Zitatkarte der Startseite (Kooperationsschritte) mit Button — Vertrauen über die Person statt über Werbung.">
        <figure className="grid bg-blue lg:grid-cols-[calc(var(--s)*420px)_1fr]">
          <div className="relative min-h-[260px]">
            <Image src="/images/process/karsten-ahlhoff.jpg" alt="Karsten Ahlhoff" fill sizes="(min-width: 1024px) 420px, 100vw" className="object-cover object-[50%_15%]" />
          </div>
          <div className="flex flex-col gap-5 p-[30px] md:p-10 2xl:p-[60px]">
            <Image src="/images/process/icon-quote.svg" alt="" width={54} height={40} className="h-10 w-[54px]" />
            <blockquote className="text-[18px] leading-[28px] font-light text-white italic xl:text-[20px] 2xl:text-[22px] 2xl:leading-[32px]">
              <p>
                Im Erstgespräch hören wir zu, ordnen Ihre Situation ein und sagen Ihnen ehrlich, wo wir Potenzial sehen — kostenlos und
                unverbindlich.
              </p>
            </blockquote>
            <div aria-hidden className="h-px w-full bg-white/10" />
            <div className="flex flex-wrap items-center justify-between gap-5">
              <figcaption className="flex flex-col gap-1">
                <span className="text-[18px] leading-[26px] font-bold text-white 2xl:text-[20px]">Karsten Ahlhoff</span>
                <span className="text-[13px] leading-[18px] text-white/60">Geschäftsführer &amp; Steuerberater</span>
              </figcaption>
              <Button href={ROUTES.kontakt}>Erstgespräch vereinbaren</Button>
            </div>
          </div>
        </figure>
      </Variant>
      <div className="pb-[calc(var(--vs)*120px)]" />
    </PageShell>
  );
}
