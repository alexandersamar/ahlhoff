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
    // re-measure once the web font has loaded and whenever the row reflows (wrap / resize)
    document.fonts.ready.then(measure);
    const ro = new ResizeObserver(measure);
    const row = refs.current[0]?.parentElement;
    if (row) ro.observe(row);
    return () => ro.disconnect();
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

/* ───────── group A: variant 2 (segmented card) + counts (variant 3) ───────── */

const Count = ({ on, n, className = "" }: { on: boolean; n: number; className?: string }) => (
  <span className={`grid size-8 shrink-0 place-items-center rounded-full text-[14px] ${on ? "bg-white text-blue" : "bg-blue/10"} ${className}`}>{n}</span>
);

function Seg({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className="flex justify-center">
      <div className={`flex flex-wrap justify-center gap-[6px] p-[6px] ${className}`}>{children}</div>
    </div>
  );
}

/* 2a — straight merge: segmented card, count circle in every item */
function A1({ topics, active, set }: V) {
  return (
    <Seg className={`${CARD} rounded-pill before:rounded-pill`}>
      {topics.map((t) => {
        const on = t.key === active;
        return (
          <button key={t.label} type="button" aria-pressed={on} onClick={() => set(t.key)}
            className={`flex items-center gap-[10px] rounded-pill py-[9px] pr-[9px] pl-[24px] text-body font-bold transition-colors ${on ? "bg-blue text-white shadow-button-inset" : "text-blue hover:text-red-dark"}`}>
            {t.label}
            <Count on={on} n={t.count} />
          </button>
        );
      })}
    </Seg>
  );
}

/* 2b — count as a small superscript number */
function A2({ topics, active, set }: V) {
  return (
    <Seg className={`${CARD} rounded-pill before:rounded-pill`}>
      {topics.map((t) => {
        const on = t.key === active;
        return (
          <button key={t.label} type="button" aria-pressed={on} onClick={() => set(t.key)}
            className={`rounded-pill px-[24px] py-[14px] text-body font-bold transition-colors ${on ? "bg-blue text-white shadow-button-inset" : "text-blue hover:text-red-dark"}`}>
            {t.label}
            <sup className={`ml-1 text-[11px] ${on ? "text-white/70" : "text-blue/50"}`}>{t.count}</sup>
          </button>
        );
      })}
    </Seg>
  );
}

/* 2c — count in brackets, lighter */
function A3({ topics, active, set }: V) {
  return (
    <Seg className={`${CARD} rounded-pill before:rounded-pill`}>
      {topics.map((t) => {
        const on = t.key === active;
        return (
          <button key={t.label} type="button" aria-pressed={on} onClick={() => set(t.key)}
            className={`rounded-pill px-[24px] py-[14px] text-body font-bold transition-colors ${on ? "bg-blue text-white shadow-button-inset" : "text-blue hover:text-red-dark"}`}>
            {t.label} <span className={`font-normal ${on ? "text-white/60" : "text-dark/40"}`}>({t.count})</span>
          </button>
        );
      })}
    </Seg>
  );
}

/* 2d — count as an outlined mini pill */
function A4({ topics, active, set }: V) {
  return (
    <Seg className={`${CARD} rounded-pill before:rounded-pill`}>
      {topics.map((t) => {
        const on = t.key === active;
        return (
          <button key={t.label} type="button" aria-pressed={on} onClick={() => set(t.key)}
            className={`flex items-center gap-[10px] rounded-pill py-[9px] pr-[9px] pl-[24px] text-body font-bold transition-colors ${on ? "bg-blue text-white shadow-button-inset" : "text-blue hover:text-red-dark"}`}>
            {t.label}
            <span className={`rounded-pill border px-[10px] py-[5px] text-[13px] leading-[18px] ${on ? "border-white/40" : "border-blue/20"}`}>{t.count}</span>
          </button>
        );
      })}
    </Seg>
  );
}

/* 2e — dark bar (Über uns surface), active blue pill */
function A5({ topics, active, set }: V) {
  return (
    <Seg className="rounded-pill bg-dark">
      {topics.map((t) => {
        const on = t.key === active;
        return (
          <button key={t.label} type="button" aria-pressed={on} onClick={() => set(t.key)}
            className={`flex items-center gap-[10px] rounded-pill py-[9px] pr-[9px] pl-[24px] text-body font-bold transition-colors ${on ? "bg-blue text-white shadow-button-inset" : "text-white/70 hover:text-blue-light-new"}`}>
            {t.label}
            <span className={`grid size-8 place-items-center rounded-full text-[14px] ${on ? "bg-white text-blue" : "bg-white/10"}`}>{t.count}</span>
          </button>
        );
      })}
    </Seg>
  );
}

/* 2f — blue bar, active white pill */
function A6({ topics, active, set }: V) {
  return (
    <Seg className="rounded-pill bg-blue shadow-button-inset">
      {topics.map((t) => {
        const on = t.key === active;
        return (
          <button key={t.label} type="button" aria-pressed={on} onClick={() => set(t.key)}
            className={`flex items-center gap-[10px] rounded-pill py-[9px] pr-[9px] pl-[24px] text-body font-bold transition-colors ${on ? "bg-white text-blue" : "text-white/80 hover:text-white"}`}>
            {t.label}
            <span className={`grid size-8 place-items-center rounded-full text-[14px] ${on ? "bg-blue text-white" : "bg-white/15"}`}>{t.count}</span>
          </button>
        );
      })}
    </Seg>
  );
}

/* 2g — fine dividers between the items */
function A7({ topics, active, set }: V) {
  return (
    <Seg className={`${CARD} items-center rounded-pill before:rounded-pill`}>
      {topics.map((t, i) => {
        const on = t.key === active;
        return (
          <span key={t.label} className="flex items-center gap-[6px]">
            {i > 0 && <span aria-hidden className="h-5 w-px bg-blue/20" />}
            <button type="button" aria-pressed={on} onClick={() => set(t.key)}
              className={`flex items-center gap-[10px] rounded-pill py-[9px] pr-[9px] pl-[24px] text-body font-bold transition-colors ${on ? "bg-blue text-white shadow-button-inset" : "text-blue hover:text-red-dark"}`}>
              {t.label}
              <Count on={on} n={t.count} />
            </button>
          </span>
        );
      })}
    </Seg>
  );
}

/* 2h — square corners (like the cards), active blue block */
function A8({ topics, active, set }: V) {
  return (
    <Seg className={CARD}>
      {topics.map((t) => {
        const on = t.key === active;
        return (
          <button key={t.label} type="button" aria-pressed={on} onClick={() => set(t.key)}
            className={`flex items-center gap-[10px] py-[9px] pr-[9px] pl-[20px] text-body font-bold transition-colors ${on ? "bg-blue text-white shadow-button-inset" : "text-blue hover:text-red-dark"}`}>
            {t.label}
            <span className={`grid size-8 place-items-center text-[14px] ${on ? "bg-white text-blue" : "bg-blue/10"}`}>{t.count}</span>
          </button>
        );
      })}
    </Seg>
  );
}

/* 2i — two lines: topic + "2 Artikel" */
function A9({ topics, active, set }: V) {
  return (
    <Seg className={`${CARD} rounded-[40px] before:rounded-[40px]`}>
      {topics.map((t) => {
        const on = t.key === active;
        return (
          <button key={t.label} type="button" aria-pressed={on} onClick={() => set(t.key)}
            className={`flex flex-col items-center rounded-[34px] px-[24px] py-[10px] transition-colors ${on ? "bg-blue text-white shadow-button-inset" : "text-blue hover:text-red-dark"}`}>
            <span className="text-body font-bold">{t.label}</span>
            <span className={`text-[13px] leading-[18px] ${on ? "text-white/70" : "text-dark/50"}`}>{t.count} Artikel</span>
          </button>
        );
      })}
    </Seg>
  );
}

/* 2j — segmented card + the sliding blue indicator (variant 8) */
function A10({ topics, active, set }: V) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const [box, setBox] = useState({ left: 0, top: 0, width: 0, height: 0 });
  const idx = topics.findIndex((t) => t.key === active);
  useLayoutEffect(() => {
    const measure = () => { const el = refs.current[idx]; if (el) setBox({ left: el.offsetLeft, top: el.offsetTop, width: el.offsetWidth, height: el.offsetHeight }); };
    measure();
    // re-measure once the web font has loaded and whenever the row reflows (wrap / resize)
    document.fonts.ready.then(measure);
    const ro = new ResizeObserver(measure);
    const row = refs.current[0]?.parentElement;
    if (row) ro.observe(row);
    return () => ro.disconnect();
  }, [idx]);
  return (
    <Seg className={`${CARD} rounded-pill before:rounded-pill`}>
      <span aria-hidden className="absolute rounded-pill bg-blue shadow-button-inset transition-all duration-500" style={box} />
      {topics.map((t, i) => {
        const on = t.key === active;
        return (
          <button key={t.label} ref={(el) => { refs.current[i] = el; }} type="button" aria-pressed={on} onClick={() => set(t.key)}
            className={`relative flex items-center gap-[10px] rounded-pill py-[9px] pr-[9px] pl-[24px] text-body font-bold transition-colors duration-500 ${on ? "text-white" : "text-blue hover:text-red-dark"}`}>
            {t.label}
            <span className={`grid size-8 place-items-center rounded-full text-[14px] transition-colors duration-500 ${on ? "bg-white text-blue" : "bg-blue/10"}`}>{t.count}</span>
          </button>
        );
      })}
    </Seg>
  );
}

/* ───────── group B: variant 10 (bar with a label) ───────── */

const tag = (on: boolean) =>
  `border px-[14px] py-[7px] text-[14px] leading-5 font-bold transition-colors ${on ? "border-blue bg-blue text-white" : "border-blue/20 bg-blue/5 text-blue hover:border-red-dark/40 hover:text-red-dark"}`;
const shownOf = (topics: Topic[], active: string | null) => topics.find((t) => t.key === active)?.count ?? 0;

/* 10a — tags with their counts */
function B1({ topics, active, set }: V) {
  return (
    <div className={`${CARD} flex flex-wrap items-center gap-x-5 gap-y-4 px-[30px] py-5`}>
      <span className="text-label font-bold text-dark/60 uppercase">Thema:</span>
      <div className="flex flex-1 flex-wrap gap-[6px]">
        {topics.map((t) => (
          <button key={t.label} type="button" aria-pressed={t.key === active} onClick={() => set(t.key)} className={tag(t.key === active)}>
            {t.label} <span className="font-normal opacity-60">{t.count}</span>
          </button>
        ))}
      </div>
      <span className="text-[13px] leading-[18px] text-dark/60">{shownOf(topics, active)} Artikel</span>
    </div>
  );
}

/* 10b — the label as a section eyebrow (— THEMA), pill tags */
function B2({ topics, active, set }: V) {
  return (
    <div className={`${CARD} flex flex-wrap items-center gap-x-5 gap-y-4 px-[30px] py-5`}>
      <span className="flex items-center gap-[10px] text-label font-bold text-blue uppercase">
        <span aria-hidden className="h-px w-5 bg-current" />
        Thema
      </span>
      <div className="flex flex-1 flex-wrap gap-[6px]">
        {topics.map((t) => (
          <button key={t.label} type="button" aria-pressed={t.key === active} onClick={() => set(t.key)} className={`rounded-pill ${tag(t.key === active)} px-[16px]`}>
            {t.label}
          </button>
        ))}
      </div>
      <span className="text-[13px] leading-[18px] text-dark/60">{shownOf(topics, active)} Artikel</span>
    </div>
  );
}

/* 10c — blue label block on the left */
function B3({ topics, active, set }: V) {
  return (
    <div className={`${CARD} flex flex-wrap items-stretch`}>
      <span className="flex items-center bg-blue px-[30px] py-5 text-label font-bold text-white uppercase shadow-button-inset">Thema</span>
      <div className="flex flex-1 flex-wrap items-center gap-[6px] px-5 py-5">
        {topics.map((t) => (
          <button key={t.label} type="button" aria-pressed={t.key === active} onClick={() => set(t.key)} className={tag(t.key === active)}>
            {t.label}
          </button>
        ))}
      </div>
      <span className="flex items-center px-[30px] text-[13px] leading-[18px] text-dark/60">{shownOf(topics, active)} Artikel</span>
    </div>
  );
}

/* 10d — dark bar */
function B4({ topics, active, set }: V) {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-4 bg-dark px-[30px] py-5 text-white">
      <span className="text-label font-bold text-white/60 uppercase">Thema:</span>
      <div className="flex flex-1 flex-wrap gap-[6px]">
        {topics.map((t) => {
          const on = t.key === active;
          return (
            <button key={t.label} type="button" aria-pressed={on} onClick={() => set(t.key)}
              className={`border px-[14px] py-[7px] text-[14px] leading-5 font-bold transition-colors ${on ? "border-blue bg-blue text-white" : "border-white/20 text-white/80 hover:border-blue-light-new hover:text-blue-light-new"}`}>
              {t.label}
            </button>
          );
        })}
      </div>
      <span className="text-[13px] leading-[18px] text-white/60">{shownOf(topics, active)} Artikel</span>
    </div>
  );
}

/* 10e — text links with underline instead of boxes */
function B5({ topics, active, set }: V) {
  return (
    <div className={`${CARD} flex flex-wrap items-center gap-x-[30px] gap-y-3 px-[30px] py-5`}>
      <span className="text-label font-bold text-dark/60 uppercase">Thema:</span>
      {topics.map((t) => (
        <button key={t.label} type="button" aria-pressed={t.key === active} onClick={() => set(t.key)}
          className={`border-b pt-[4px] pb-[3px] text-body transition-colors ${t.key === active ? "border-blue font-bold text-blue" : "border-transparent hover:text-red-dark"}`}>
          {t.label}
        </button>
      ))}
      <span className="ml-auto text-[13px] leading-[18px] text-dark/60">{shownOf(topics, active)} Artikel</span>
    </div>
  );
}

/* 10f — tags with the small Leistungen icons */
function B6({ topics, active, set }: V) {
  return (
    <div className={`${CARD} flex flex-wrap items-center gap-x-5 gap-y-4 px-[30px] py-5`}>
      <span className="text-label font-bold text-dark/60 uppercase">Thema:</span>
      <div className="flex flex-1 flex-wrap gap-[6px]">
        {topics.map((t) => {
          const on = t.key === active;
          return (
            <button key={t.label} type="button" aria-pressed={on} onClick={() => set(t.key)} className={`flex items-center gap-2 ${tag(on)} pl-[8px]`}>
              <span className={`grid size-6 place-items-center ${on ? "bg-white" : ""}`}>
                <Image src={iconOf(t)} alt="" width={18} height={18} />
              </span>
              {t.label}
            </button>
          );
        })}
      </div>
      <span className="text-[13px] leading-[18px] text-dark/60">{shownOf(topics, active)} Artikel</span>
    </div>
  );
}

/* 10g — two rows: label + count on top, tags below */
function B7({ topics, active, set }: V) {
  return (
    <div className={`${CARD} flex flex-col gap-4 px-[30px] py-5`}>
      <div className="flex items-center justify-between gap-5">
        <span className="text-label font-bold text-dark/60 uppercase">Nach Thema filtern</span>
        <span className="text-[13px] leading-[18px] text-dark/60">{shownOf(topics, active)} Artikel</span>
      </div>
      <div className="h-px bg-dark/10" />
      <div className="flex flex-wrap gap-[6px]">
        {topics.map((t) => (
          <button key={t.label} type="button" aria-pressed={t.key === active} onClick={() => set(t.key)} className={tag(t.key === active)}>
            {t.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/* 10h — tags with a count square inside (variant 3 idea) */
function B8({ topics, active, set }: V) {
  return (
    <div className={`${CARD} flex flex-wrap items-center gap-x-5 gap-y-4 px-[30px] py-5`}>
      <span className="text-label font-bold text-dark/60 uppercase">Thema:</span>
      <div className="flex flex-1 flex-wrap gap-[6px]">
        {topics.map((t) => {
          const on = t.key === active;
          return (
            <button key={t.label} type="button" aria-pressed={on} onClick={() => set(t.key)} className={`flex items-center gap-[10px] ${tag(on)} pr-[6px]`}>
              {t.label}
              <span className={`grid size-6 place-items-center text-[12px] ${on ? "bg-white text-blue" : "bg-blue/10"}`}>{t.count}</span>
            </button>
          );
        })}
      </div>
      <span className="text-[13px] leading-[18px] text-dark/60">{shownOf(topics, active)} Artikel</span>
    </div>
  );
}

/* 10i — "Filter zurücksetzen ×" on the right once a topic is chosen */
function B9({ topics, active, set }: V) {
  return (
    <div className={`${CARD} flex flex-wrap items-center gap-x-5 gap-y-4 px-[30px] py-5`}>
      <span className="text-label font-bold text-dark/60 uppercase">Thema:</span>
      <div className="flex flex-1 flex-wrap gap-[6px]">
        {topics.filter((t) => t.key !== null).map((t) => (
          <button key={t.label} type="button" aria-pressed={t.key === active} onClick={() => set(t.key === active ? null : t.key)} className={tag(t.key === active)}>
            {t.label}
          </button>
        ))}
      </div>
      {active ? (
        <button type="button" onClick={() => set(null)} className="text-[14px] leading-5 font-bold text-red transition-colors hover:text-red-dark">
          Filter zurücksetzen ×
        </button>
      ) : (
        <span className="text-[13px] leading-[18px] text-dark/60">{shownOf(topics, active)} Artikel</span>
      )}
    </div>
  );
}

/* 10j — glass bar (white 40 % + blur, blue 20 % border), pill tags */
function B10({ topics, active, set }: V) {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-4 rounded-pill border border-blue/20 bg-white/40 py-[9px] pr-[29px] pl-[9px] backdrop-blur-glass max-md:rounded-[30px]">
      <span className="rounded-pill bg-blue px-[20px] py-[9px] text-label font-bold text-white uppercase shadow-button-inset">Thema</span>
      <div className="flex flex-1 flex-wrap gap-[6px]">
        {topics.map((t) => (
          <button key={t.label} type="button" aria-pressed={t.key === active} onClick={() => set(t.key)} className={`rounded-pill ${tag(t.key === active)} px-[16px]`}>
            {t.label}
          </button>
        ))}
      </div>
      <span className="text-[13px] leading-[18px] text-dark/60">{shownOf(topics, active)} Artikel</span>
    </div>
  );
}

type Item = { n: string; title: string; note: string; C: (p: V) => ReactNode; bleed?: boolean };

const GROUP_A: Item[] = [
  { n: "2a", title: "Segment + Zahl im Kreis", note: "Variante 2 mit dem Zahlenkreis aus Variante 3 — direkt kombiniert.", C: A1 },
  { n: "2b", title: "Segment + hochgestellte Zahl", note: "Die Zahl klein hochgestellt hinter dem Thema.", C: A2 },
  { n: "2c", title: "Segment + Zahl in Klammern", note: "„Unternehmen (2)“, die Zahl in normaler Stärke und heller.", C: A3 },
  { n: "2d", title: "Segment + Zahl als Mini-Pille", note: "Die Zahl in einer kleinen umrandeten Pille.", C: A4 },
  { n: "2e", title: "Dunkle Leiste", note: "Die Leiste dunkelblau wie „Über uns“, aktive Pille blau.", C: A5 },
  { n: "2f", title: "Blaue Leiste", note: "Die Leiste blau, die aktive Pille weiß mit blauer Zahl.", C: A6 },
  { n: "2g", title: "Segment mit Trennlinien", note: "Feine Linien zwischen den Themen.", C: A7 },
  { n: "2h", title: "Eckiges Segment", note: "Ohne Rundung, wie die Karten der Startseite; auch die Zahl eckig.", C: A8 },
  { n: "2i", title: "Segment, zweizeilig", note: "Thema und darunter „2 Artikel“.", C: A9 },
  { n: "2j", title: "Segment mit gleitender Markierung", note: "Wie 2a, die blaue Fläche gleitet zum gewählten Thema (bitte durchklicken).", C: A10 },
];

const GROUP_B: Item[] = [
  { n: "10a", title: "Tags mit Zahl", note: "Wie Variante 10, die Artikelanzahl im Tag.", C: B1 },
  { n: "10b", title: "Eyebrow-Label, runde Tags", note: "„— THEMA“ wie die Abschnitts-Labels, Tags als Pillen.", C: B2 },
  { n: "10c", title: "Blauer Label-Block", note: "Links ein blaues Feld „THEMA“, rechts die Anzahl.", C: B3 },
  { n: "10d", title: "Dunkle Leiste", note: "Dunkelblau wie „Über uns“, Tags weiß umrandet, aktiv blau.", C: B4 },
  { n: "10e", title: "Textlinks statt Tags", note: "Themen als Text mit Unterstrich wie das Hauptmenü, in der Karte.", C: B5 },
  { n: "10f", title: "Tags mit Icons", note: "Kleine Leistungs-Icons in den Tags.", C: B6 },
  { n: "10g", title: "Zweizeilig", note: "Oben „Nach Thema filtern“ + Anzahl, Linie, darunter die Tags.", C: B7 },
  { n: "10h", title: "Tags mit Zahlenfeld", note: "Ein kleines Zahlenquadrat im Tag (Idee aus Variante 3).", C: B8 },
  { n: "10i", title: "Mit „Filter zurücksetzen“", note: "Ohne „Alle Themen“-Tag: ein Klick wählt, zweiter Klick hebt auf; rechts „Filter zurücksetzen ×“.", C: B9 },
  { n: "10j", title: "Gläserne Pillen-Leiste", note: "Weiß 40 % mit Unschärfe, links ein blaues „THEMA“, Tags als Pillen.", C: B10 },
];

const ORIGINAL: Item[] = VARIANTS.map((v, i) => ({ n: String(i + 1), ...v }));

export default function FilterVariants({ topics }: { topics: Topic[] }) {
  return (
    <>
      <GroupTitle>Variante 2 + Anzahl — 10 Versionen</GroupTitle>
      {GROUP_A.map((v) => <Row key={v.n} v={v} topics={topics} />)}
      <GroupTitle>Variante 10 — 10 Versionen</GroupTitle>
      {GROUP_B.map((v) => <Row key={v.n} v={v} topics={topics} />)}
      <GroupTitle>Die ersten 10 Varianten</GroupTitle>
      {ORIGINAL.map((v) => <Row key={v.n} v={v} topics={topics} />)}
    </>
  );
}

function GroupTitle({ children }: { children: ReactNode }) {
  return (
    <div className="container-site border-t-2 border-blue pt-(--hg) pb-5">
      <h2 className="font-display text-h3 font-bold uppercase">{children}</h2>
    </div>
  );
}

function Row({ v, topics }: { v: Item; topics: Topic[] }) {
  const [active, set] = useState<string | null>(null);
  const count = topics.find((t) => t.key === active)?.count ?? 0;
  return (
    <section aria-labelledby={`f${v.n}`} className="flex flex-col gap-5 border-t border-dark/10 py-(--hg)">
      <header className="container-site flex flex-wrap items-end justify-between gap-x-5 gap-y-1">
        <div className="flex flex-col gap-1">
          <h3 id={`f${v.n}`} className="text-[18px] leading-[24px] font-extrabold tracking-[-0.05em] text-blue 2xl:text-[20px] 2xl:leading-[26px]">
            Variante {v.n} — {v.title}
          </h3>
          <p className="text-[14px] leading-5 text-dark/60">{v.note}</p>
        </div>
        <p className="text-[13px] leading-[18px] text-dark/60">Angezeigt: {count} Artikel</p>
      </header>
      {v.bleed ? <v.C topics={topics} active={active} set={set} /> : <div className="container-site"><v.C topics={topics} active={active} set={set} /></div>}
    </section>
  );
}
