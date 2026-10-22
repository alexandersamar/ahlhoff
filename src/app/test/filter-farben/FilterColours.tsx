"use client";

import { useState, type ReactNode } from "react";
import { CARD } from "@/lib/styles";

type Topic = { key: string | null; label: string; count: number };
type Tone = "light" | "dark";

const TAGS: Record<Tone, { on: string; off: string; chipOn: string; chipOff: string; text: string }> = {
  light: {
    on: "border-blue bg-blue text-white hover:brightness-110",
    off: "border-blue/20 bg-blue/5 text-blue hover:border-red-dark/40 hover:bg-red-dark/5 hover:text-red-dark",
    chipOn: "bg-white/10 text-white group-hover:bg-white/20",
    chipOff: "bg-blue/10 group-hover:bg-red-dark/10",
    text: "text-dark/60",
  },
  dark: {
    on: "border-white bg-white text-blue hover:brightness-95",
    off: "border-white/20 bg-white/5 text-white hover:border-white/60 hover:bg-white/10",
    chipOn: "bg-blue/10 text-blue",
    chipOff: "bg-white/10",
    text: "text-white/60",
  },
};

/** the approved 10h bar; only the panel surface (and the tag tone on dark panels) changes */
function Bar({ panel, tone, topics }: { panel: string; tone: Tone; topics: Topic[] }) {
  const [active, setActive] = useState<string | null>(null);
  const t = TAGS[tone];
  const shown = topics.find((x) => x.key === active)?.count ?? 0;
  return (
    <div className={`grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-x-5 gap-y-4 px-[30px] py-5 max-md:items-center ${panel}`}>
      <span className={`flex h-9 items-center text-label font-bold uppercase max-md:h-auto ${t.text}`}>Thema:</span>
      <div className="flex flex-wrap gap-[6px] max-md:col-span-3 max-md:row-start-2">
        {topics.map((x) => {
          const on = x.key === active;
          return (
            <button key={x.label} type="button" aria-pressed={on} onClick={() => setActive(x.key)}
              className={`group flex items-center gap-[10px] border py-[7px] pr-[6px] pl-[14px] text-[14px] leading-5 font-bold transition-[color,background-color,border-color,filter] ${on ? t.on : t.off}`}>
              {x.label}
              <span className={`grid h-[18px] min-w-6 place-items-center px-[6px] text-[12px] leading-[18px] transition-colors ${on ? t.chipOn : t.chipOff}`}>{x.count}</span>
            </button>
          );
        })}
      </div>
      <span className={`flex h-9 items-center text-[13px] leading-[18px] max-md:col-start-3 max-md:row-start-1 max-md:h-auto ${t.text}`}>{shown} Artikel</span>
    </div>
  );
}

const VARIANTS: { title: string; note: string; panel: string; tone: Tone }[] = [
  { title: "Зараз (біла картка)", note: "Для порівняння: та сама поверхня, що й у карток статей.", panel: CARD, tone: "light" },
  { title: "Синя", note: "Фірмовий синій із внутрішньою тінню, як кнопки й блок форми на головній. Теги білі.", panel: "bg-blue shadow-button-inset", tone: "dark" },
  { title: "Темно-синя", note: "Колір фону «Über uns» і футера. Найсильніший контраст зі статтями.", panel: "bg-dark", tone: "dark" },
  { title: "Синій градієнт", note: "Від синього до світло-синього (blue-light-new).", panel: "bg-linear-to-r from-blue to-blue-light-new", tone: "dark" },
  { title: "Світло-блакитна + розмиття", note: "Легкий синій тон (blue 5 %) з тонкою рамкою і розмиттям фону (blur 30, як скло на головній) — візерунок під панеллю розмитий.", panel: "border border-blue/20 bg-blue/5 backdrop-blur-glass", tone: "light" },
  { title: "Блакитна насиченіша + розмиття", note: "Blue 10 % без рамки, з розмиттям фону (blur 30) — помітніше відділяється.", panel: "bg-blue/10 backdrop-blur-glass", tone: "light" },
  { title: "Сіра (токен gray)", note: "Колір фону секцій #F5F7FA з тонкою рамкою.", panel: "border border-dark/10 bg-gray", tone: "light" },
  { title: "Скло", note: "Біле 40 % з розмиттям, крізь панель видно візерунок сторінки.", panel: "border border-blue/20 bg-white/40 backdrop-blur-glass", tone: "light" },
  { title: "Без панелі, лінії зверху й знизу", note: "Фону немає, лише дві тонкі сині лінії — фільтр стає частиною сторінки, а не карткою.", panel: "border-y border-blue/20", tone: "light" },
  { title: "Біла з синьою смугою зліва", note: "Біла картка, але з товстою синьою смугою зліва, як акцент.", panel: `${CARD} border-l-4 border-blue`, tone: "light" },
];

export default function FilterColours({ topics, feature }: { topics: Topic[]; feature: ReactNode }) {
  return (
    <>
      {VARIANTS.map((v, i) => (
        <section key={v.title} aria-labelledby={`c${i}`} className="flex flex-col gap-5 border-t border-dark/10 py-(--hg)">
          <header className="container-site flex flex-col gap-1">
            <h2 id={`c${i}`} className="text-[18px] leading-[24px] font-extrabold tracking-[-0.05em] text-blue 2xl:text-[20px] 2xl:leading-[26px]">
              Варіант {i + 1} — {v.title}
            </h2>
            <p className="text-[14px] leading-5 text-dark/60">{v.note}</p>
          </header>
          <div className="container-site flex flex-col gap-[30px]">
            <Bar panel={v.panel} tone={v.tone} topics={topics} />
            {feature}
          </div>
        </section>
      ))}
    </>
  );
}
