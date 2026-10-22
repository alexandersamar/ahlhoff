"use client";

import { useState, type ReactNode } from "react";
import { CARD } from "@/lib/styles";

type Topic = { key: string | null; label: string; count: number };
type V = { topics: Topic[]; active: string | null; set: (k: string | null) => void };

const tag = (on: boolean) =>
  `border px-[14px] py-[7px] text-[14px] leading-5 font-bold transition-[color,background-color,border-color,filter] ${on ? "border-blue bg-blue text-white hover:brightness-110" : "border-blue/20 bg-blue/5 text-blue hover:border-red-dark/40 hover:bg-red-dark/5 hover:text-red-dark"}`;
const shownOf = (topics: Topic[], active: string | null) => topics.find((t) => t.key === active)?.count ?? 0;

/* 10a — tags with their counts */
function B1({ topics, active, set }: V) {
  return (
    <div className={`${CARD} grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-x-5 gap-y-4 px-[30px] py-5 max-md:items-center`}>
      {/* label and count stay centred on the FIRST row of tags (h-9 = one 36px tag) however many rows wrap;
          phones: label + count form their own first row, the tags start on the second, full width */}
      <span className="flex h-9 items-center text-label font-bold text-dark/60 uppercase max-md:h-auto">Thema:</span>
      <div className="flex flex-wrap gap-[6px] max-md:col-span-3 max-md:row-start-2">
        {topics.map((t) => (
          <button key={t.label} type="button" aria-pressed={t.key === active} onClick={() => set(t.key)} className={tag(t.key === active)}>
            {t.label} <span className="font-normal opacity-60">{t.count}</span>
          </button>
        ))}
      </div>
      <span className="flex h-9 items-center text-[13px] leading-[18px] text-dark/60 max-md:col-start-3 max-md:row-start-1 max-md:h-auto">{shownOf(topics, active)} Artikel</span>
    </div>
  );
}

/* 10h — tags with a count square inside (variant 3 idea) */
function B8({ topics, active, set }: V) {
  return (
    <div className={`${CARD} grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-x-5 gap-y-4 px-[30px] py-5 max-md:items-center`}>
      {/* label and count stay centred on the FIRST row of tags (h-9 = one 36px tag) however many rows wrap;
          phones: label + count form their own first row, the tags start on the second, full width */}
      <span className="flex h-9 items-center text-label font-bold text-dark/60 uppercase max-md:h-auto">Thema:</span>
      <div className="flex flex-wrap gap-[6px] max-md:col-span-3 max-md:row-start-2">
        {topics.map((t) => {
          const on = t.key === active;
          return (
            <button key={t.label} type="button" aria-pressed={on} onClick={() => set(t.key)} className={`group flex items-center gap-[10px] ${tag(on)} pr-[6px]`}>
              {t.label}
              {/* 18 high (tag text line 20); hover = the tag's red-dark; active: white 10 % → 20 % on hover */}
              <span className={`grid h-[18px] min-w-6 place-items-center px-[6px] text-[12px] leading-[18px] transition-colors ${on ? "bg-white/10 text-white group-hover:bg-white/20" : "bg-blue/10 group-hover:bg-red-dark/10"}`}>{t.count}</span>
            </button>
          );
        })}
      </div>
      <span className="flex h-9 items-center text-[13px] leading-[18px] text-dark/60 max-md:col-start-3 max-md:row-start-1 max-md:h-auto">{shownOf(topics, active)} Artikel</span>
    </div>
  );
}

type Item = { n: string; title: string; note: string; C: (p: V) => ReactNode };

const FINALISTS: Item[] = [
  { n: "10a", title: "Tags mit Zahl", note: "Die Artikelanzahl als helle Zahl im Tag.", C: B1 },
  { n: "10h", title: "Tags mit Zahlenfeld", note: "Die Artikelanzahl in einem kleinen Quadrat im Tag.", C: B8 },
];

/** The two finalists directly one under the other, each live (click a topic). */
export default function FilterVariants({ topics }: { topics: Topic[] }) {
  return (
    <div className="container-site flex flex-col gap-10 border-t border-dark/10 pt-(--hg)">
      {FINALISTS.map((v) => (
        <Row key={v.n} v={v} topics={topics} />
      ))}
    </div>
  );
}

function Row({ v, topics }: { v: Item; topics: Topic[] }) {
  const [active, set] = useState<string | null>(null);
  return (
    <section aria-labelledby={`f${v.n}`} className="flex flex-col gap-4">
      <header className="flex flex-col gap-1">
        <h2 id={`f${v.n}`} className="text-[18px] leading-[24px] font-extrabold tracking-[-0.05em] text-blue 2xl:text-[20px] 2xl:leading-[26px]">
          Variante {v.n} — {v.title}
        </h2>
        <p className="text-[14px] leading-5 text-dark/60">{v.note}</p>
      </header>
      <v.C topics={topics} active={active} set={set} />
    </section>
  );
}
