"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { CARD } from "@/lib/styles";

type Topic = { key: string | null; label: string; count: number };
type V = { topics: Topic[]; active: string | null; set: (k: string | null) => void };

const ICON: Record<string, string> = {
  all: "/images/services/icon-jahresabschluss.svg",
  Unternehmen: "/images/services/icon-nachfolge.svg",
  Gestaltung: "/images/services/icon-steuergestaltung.svg",
  Privatpersonen: "/images/services/icon-privat.svg",
  Digitalisierung: "/images/services/icon-digital.svg",
};
const iconOf = (t: Topic) => ICON[t.key ?? "all"];

/* 1 — header nav: plain text, active = blue + underline (like "Startseite") */
function V1({ topics, active, set }: V) {
  return (
    <div className="flex flex-wrap justify-center gap-x-[30px] gap-y-3 2xl:gap-x-10">
      {topics.map((t) => (
        <button key={t.label} type="button" aria-pressed={t.key === active} onClick={() => set(t.key)}
          className={`border-b pt-[10px] pb-[9px] text-body transition-colors ${t.key === active ? "border-blue text-blue" : "border-transparent hover:text-red-dark"}`}>
          {t.label}
        </button>
      ))}
    </div>
  );
}

/* 2 — segmented control: one white card, the active topic as a blue pill inside */
function V2({ topics, active, set }: V) {
  return (
    <div className="flex justify-center">
      <div className={`${CARD} flex flex-wrap justify-center gap-[6px] rounded-pill p-[6px] before:rounded-pill`}>
        {topics.map((t) => (
          <button key={t.label} type="button" aria-pressed={t.key === active} onClick={() => set(t.key)}
            className={`rounded-pill px-[24px] py-[14px] text-body font-bold transition-colors ${t.key === active ? "bg-blue text-white shadow-button-inset" : "text-blue hover:text-red-dark"}`}>
            {t.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/* 3 — current pills + article count in a small circle */
function V3({ topics, active, set }: V) {
  return (
    <div className="flex flex-wrap justify-center gap-[10px]">
      {topics.map((t) => {
        const on = t.key === active;
        return (
          <button key={t.label} type="button" aria-pressed={on} onClick={() => set(t.key)}
            className={`flex items-center gap-[10px] rounded-pill border py-[9px] pr-[9px] pl-[24px] text-body font-bold transition-colors ${on ? "border-blue bg-blue text-white" : "border-blue/40 bg-white/40 text-blue backdrop-blur-glass hover:border-red-dark/40 hover:text-red-dark"}`}>
            {t.label}
            <span className={`grid size-8 place-items-center rounded-full text-[14px] ${on ? "bg-white text-blue" : "bg-blue/10"}`}>{t.count}</span>
          </button>
        );
      })}
    </div>
  );
}

/* 4 — pills with the Leistungen icons */
function V4({ topics, active, set }: V) {
  return (
    <div className="flex flex-wrap justify-center gap-[10px]">
      {topics.map((t) => {
        const on = t.key === active;
        return (
          <button key={t.label} type="button" aria-pressed={on} onClick={() => set(t.key)}
            className={`flex items-center gap-[10px] rounded-pill border py-[7px] pr-[24px] pl-[7px] text-body font-bold transition-colors ${on ? "border-blue bg-blue text-white" : "border-blue/40 bg-white/40 text-blue backdrop-blur-glass hover:border-red-dark/40 hover:text-red-dark"}`}>
            <span className={`grid size-[34px] place-items-center rounded-full ${on ? "bg-white" : "bg-white/80"}`}>
              <Image src={iconOf(t)} alt="" width={22} height={22} />
            </span>
            {t.label}
          </button>
        );
      })}
    </div>
  );
}

/* 5 — section eyebrows: "— UNTERNEHMEN", active blue with the dash, others dark/40 */
function V5({ topics, active, set }: V) {
  return (
    <div className="flex flex-wrap justify-center gap-x-[30px] gap-y-3">
      {topics.map((t) => {
        const on = t.key === active;
        return (
          <button key={t.label} type="button" aria-pressed={on} onClick={() => set(t.key)}
            className={`flex items-center gap-[10px] text-label font-bold uppercase transition-colors ${on ? "text-blue" : "text-dark/40 hover:text-red-dark"}`}>
            <span aria-hidden className={`h-px bg-current transition-[width] ${on ? "w-5" : "w-0"}`} />
            {t.label}
            <sup className="text-[10px]">{t.count}</sup>
          </button>
        );
      })}
    </div>
  );
}

/* 6 — the ticker strip: full-width blue band, white items with the ticker dots, active underlined */
function V6({ topics, active, set }: V) {
  return (
    <div className="bg-blue py-[15px]">
      <div className="container-site flex flex-wrap items-center justify-center gap-x-10 gap-y-2">
        {topics.map((t, i) => (
          <span key={t.label} className="flex items-center gap-10">
            {i > 0 && <Image src="/images/ticker/circle.svg" alt="" width={6} height={6} />}
            <button type="button" aria-pressed={t.key === active} onClick={() => set(t.key)}
              className={`border-b pt-[5px] pb-[4px] font-medium whitespace-nowrap transition-colors ${t.key === active ? "border-white text-white" : "border-transparent text-white/60 hover:text-white/40"}`}>
              {t.label}
            </button>
          </span>
        ))}
      </div>
    </div>
  );
}

/* 7 — mini Leistungen cards: icon, topic, number of articles; active card blue */
function V7({ topics, active, set }: V) {
  return (
    <div className="grid grid-cols-2 gap-[10px] md:grid-cols-3 lg:grid-cols-5">
      {topics.map((t) => {
        const on = t.key === active;
        return (
          <button key={t.label} type="button" aria-pressed={on} onClick={() => set(t.key)}
            className={`flex flex-col items-start gap-4 p-5 text-left transition-colors ${on ? "bg-blue text-white shadow-button-inset" : `${CARD} hover:text-blue`}`}>
            <span className={`grid size-12 place-items-center rounded-full ${on ? "bg-white" : "border border-blue/20 bg-linear-to-b from-blue/10 to-blue/0"}`}>
              <Image src={iconOf(t)} alt="" width={26} height={26} />
            </span>
            <span className="flex flex-col gap-1">
              <span className="text-[18px] leading-[24px] font-extrabold tracking-[-0.05em]">{t.label}</span>
              <span className={`text-[13px] leading-[18px] ${on ? "text-white/70" : "text-dark/60"}`}>{t.count} Artikel</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

/* 8 — pills in a row with a sliding blue indicator behind the active one */
function V8({ topics, active, set }: V) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const [box, setBox] = useState({ left: 0, top: 0, width: 0, height: 0 });
  const idx = topics.findIndex((t) => t.key === active);
  useLayoutEffect(() => {
    const measure = () => { const el = refs.current[idx]; if (el) setBox({ left: el.offsetLeft, top: el.offsetTop, width: el.offsetWidth, height: el.offsetHeight }); };
    measure();
    addEventListener("resize", measure);
    return () => removeEventListener("resize", measure);
  }, [idx]);
  return (
    <div className="flex justify-center">
      <div className="relative flex flex-wrap justify-center gap-[10px]">
        <span aria-hidden className="absolute rounded-pill bg-blue shadow-button-inset transition-all duration-500" style={box} />
        {topics.map((t, i) => (
          <button key={t.label} ref={(el) => { refs.current[i] = el; }} type="button" aria-pressed={t.key === active} onClick={() => set(t.key)}
            className={`relative rounded-pill border px-[24px] py-[14px] text-body font-bold transition-colors duration-500 ${t.key === active ? "border-transparent text-white" : "border-blue/40 text-blue hover:text-red-dark"}`}>
            {t.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/* 9 — big Barlow words separated by slashes, active blue (like the H2 accent) */
function V9({ topics, active, set }: V) {
  return (
    <div className="flex flex-wrap items-baseline justify-center gap-x-4 gap-y-2">
      {topics.map((t, i) => (
        <span key={t.label} className="flex items-baseline gap-4">
          {i > 0 && <span aria-hidden className="font-display text-h3 text-dark/20">/</span>}
          <button type="button" aria-pressed={t.key === active} onClick={() => set(t.key)}
            className={`font-display text-h3 font-bold uppercase transition-colors ${t.key === active ? "text-blue" : "text-dark/40 hover:text-dark"}`}>
            {t.label}
          </button>
        </span>
      ))}
    </div>
  );
}

/* 10 — left-aligned row inside a card: "Thema:" label, square tags, count on the right */
function V10({ topics, active, set }: V) {
  const shown = topics.find((t) => t.key === active)?.count ?? 0;
  return (
    <div className={`${CARD} flex flex-wrap items-center gap-x-5 gap-y-4 px-[30px] py-5`}>
      <span className="text-label font-bold text-dark/60 uppercase">Thema:</span>
      <div className="flex flex-1 flex-wrap gap-[6px]">
        {topics.map((t) => (
          <button key={t.label} type="button" aria-pressed={t.key === active} onClick={() => set(t.key)}
            className={`border px-[14px] py-[7px] text-[14px] leading-5 font-bold transition-colors ${t.key === active ? "border-blue bg-blue text-white" : "border-blue/20 bg-blue/5 text-blue hover:border-red-dark/40 hover:text-red-dark"}`}>
            {t.label}
          </button>
        ))}
      </div>
      <span className="text-[13px] leading-[18px] text-dark/60">{shown} Artikel</span>
    </div>
  );
}

const VARIANTS: { title: string; note: string; C: (p: V) => ReactNode; bleed?: boolean }[] = [
  { title: "Wie das Hauptmenü", note: "Nur Text, aktiv blau mit Unterstrich — wie „Startseite“ in der Navigation. Sehr ruhig.", C: V1 },
  { title: "Segment-Schalter", note: "Eine weiße Karte als Leiste, das aktive Thema als blaue Pille darin.", C: V2 },
  { title: "Pillen mit Anzahl", note: "Wie bisher, dazu ein kleiner Kreis mit der Zahl der Artikel.", C: V3 },
  { title: "Pillen mit Leistungs-Icons", note: "Die Icons der Leistungen-Karten vor jedem Thema.", C: V4 },
  { title: "Eyebrows", note: "Im Stil der Abschnitts-Labels (— UNTERNEHMEN); der Strich erscheint beim aktiven Thema.", C: V5 },
  { title: "Blaues Band wie der Ticker", note: "Volle Breite in Blau, Punkte zwischen den Themen — wie das Band unter dem Hero.", C: V6, bleed: true },
  { title: "Mini-Karten", note: "Fünf kleine Karten wie die Leistungen: Icon, Thema, Artikelanzahl; die aktive blau.", C: V7 },
  { title: "Gleitende Markierung", note: "Die blaue Fläche gleitet zum gewählten Thema (bitte durchklicken).", C: V8 },
  { title: "Große Wörter", note: "Themen in Barlow wie die Überschriften, getrennt durch Schrägstriche; aktiv blau.", C: V9 },
  { title: "Leiste mit Label", note: "Linksbündig in einer Karte: „Thema:“, eckige Tags, rechts die Artikelanzahl.", C: V10 },
];

export default function FilterVariants({ topics }: { topics: Topic[] }) {
  return (
    <>
      {VARIANTS.map((v, i) => (
        <Row key={v.title} n={i + 1} v={v} topics={topics} />
      ))}
    </>
  );
}

function Row({ n, v, topics }: { n: number; v: (typeof VARIANTS)[number]; topics: Topic[] }) {
  const [active, set] = useState<string | null>(null);
  const count = topics.find((t) => t.key === active)?.count ?? 0;
  return (
    <section aria-labelledby={`f${n}`} className="flex flex-col gap-5 border-t border-dark/10 py-(--hg)">
      <header className="container-site flex flex-wrap items-end justify-between gap-x-5 gap-y-1">
        <div className="flex flex-col gap-1">
          <h2 id={`f${n}`} className="text-[18px] leading-[24px] font-extrabold tracking-[-0.05em] text-blue 2xl:text-[20px] 2xl:leading-[26px]">
            Variante {n} — {v.title}
          </h2>
          <p className="text-[14px] leading-5 text-dark/60">{v.note}</p>
        </div>
        <p className="text-[13px] leading-[18px] text-dark/60">Angezeigt: {count} Artikel</p>
      </header>
      {v.bleed ? <v.C topics={topics} active={active} set={set} /> : <div className="container-site"><v.C topics={topics} active={active} set={set} /></div>}
    </section>
  );
}
