"use client";

import { useState, type ReactNode } from "react";

type K = "u" | "p";
const L: Record<K, string> = { u: "Unternehmen", p: "Privatperson" };
const KEYS: K[] = ["u", "p"];
const SUB: Record<K, string> = { u: "GmbH, UG, KG, GbR, OHG", p: "Einkommensteuer & Vermögen" };

/* small icons drawn with borders (test only — real ones would come from Figma) */
const IconU = () => (
  <span aria-hidden className="relative block size-5 shrink-0">
    <span className="absolute inset-x-[3px] top-[3px] bottom-0 border-[1.5px] border-current" />
    <span className="absolute top-[8px] left-[7px] size-[2px] bg-current shadow-[4px_0_0_currentColor,0_4px_0_currentColor,4px_4px_0_currentColor]" />
  </span>
);
const IconP = () => (
  <span aria-hidden className="relative block size-5 shrink-0">
    <span className="absolute top-0 left-1/2 size-[8px] -translate-x-1/2 rounded-full border-[1.5px] border-current" />
    <span className="absolute inset-x-[2px] bottom-0 h-[9px] rounded-t-full border-[1.5px] border-b-0 border-current" />
  </span>
);
const ICON: Record<K, ReactNode> = { u: <IconU />, p: <IconP /> };

type R = (k: K, set: (k: K) => void) => ReactNode;
const radio = (k: K, cur: K, set: (k: K) => void, className: string, children: ReactNode) => (
  <button key={k} type="button" role="radio" aria-checked={cur === k} onClick={() => set(k)} className={className}>
    {children}
  </button>
);

const VARIANTS: { title: string; note: string; render: R }[] = [
  {
    title: "Зараз: два поля",
    note: "Дві кнопки у вигляді полів форми, вибрана — біла.",
    render: (cur, set) => (
      <div role="radiogroup" className="grid grid-cols-2 gap-[10px]">
        {KEYS.map((k) =>
          radio(k, cur, set, `border px-5 py-[18px] font-bold transition-colors ${cur === k ? "border-white bg-white text-blue" : "border-white/20 bg-white/20 text-white hover:border-white/40"}`, L[k]),
        )}
      </div>
    ),
  },
  {
    title: "Сегментований перемикач з повзунком",
    note: "Одна смужка, біла плашка плавно переїжджає під вибраним словом — як перемикач у застосунках.",
    render: (cur, set) => (
      <div role="radiogroup" className="relative grid grid-cols-2 border border-white/20 bg-white/10 p-1">
        <span aria-hidden className={`absolute inset-y-1 left-1 w-[calc(50%-4px)] bg-white transition-transform duration-300 ${cur === "p" ? "translate-x-full" : ""}`} />
        {KEYS.map((k) => radio(k, cur, set, `relative z-10 py-[14px] font-bold transition-colors ${cur === k ? "text-blue" : "text-white/80 hover:text-white"}`, L[k]))}
      </div>
    ),
  },
  {
    title: "Пігулка з повзунком",
    note: "Те саме, але заокруглене, як кнопки сайту.",
    render: (cur, set) => (
      <div role="radiogroup" className="relative grid grid-cols-2 rounded-pill border border-white/20 bg-white/10 p-1">
        <span aria-hidden className={`absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-pill bg-white shadow-3 transition-transform duration-300 ${cur === "p" ? "translate-x-full" : ""}`} />
        {KEYS.map((k) => radio(k, cur, set, `relative z-10 py-[14px] font-bold transition-colors ${cur === k ? "text-blue" : "text-white/80 hover:text-white"}`, L[k]))}
      </div>
    ),
  },
  {
    title: "Картки з іконкою і підписом",
    note: "Дві великі картки: іконка, назва і короткий підпис, вибрана — біла.",
    render: (cur, set) => (
      <div role="radiogroup" className="grid grid-cols-2 gap-[10px]">
        {KEYS.map((k) =>
          radio(
            k,
            cur,
            set,
            `flex flex-col items-start gap-3 border p-5 text-left transition-colors ${cur === k ? "border-white bg-white text-blue" : "border-white/20 bg-white/10 text-white hover:border-white/40"}`,
            <>
              {ICON[k]}
              <span className="flex flex-col gap-1">
                <span className="font-bold">{L[k]}</span>
                <span className={`text-[13px] leading-[18px] ${cur === k ? "text-dark/60" : "text-white/60"}`}>{SUB[k]}</span>
              </span>
            </>,
          ),
        )}
      </div>
    ),
  },
  {
    title: "Радіокнопки-кружечки",
    note: "Класичні кружечки, як чекбокси форми, але круглі; найменше місця.",
    render: (cur, set) => (
      <div role="radiogroup" className="flex flex-wrap gap-x-[30px] gap-y-3">
        {KEYS.map((k) =>
          radio(
            k,
            cur,
            set,
            "flex items-center gap-[10px] text-white",
            <>
              <span className={`grid size-6 place-items-center rounded-full border transition-colors ${cur === k ? "border-white bg-white" : "border-white/40 bg-white/20"}`}>
                <span className={`size-[10px] rounded-full bg-blue transition-transform ${cur === k ? "scale-100" : "scale-0"}`} />
              </span>
              {L[k]}
            </>,
          ),
        )}
      </div>
    ),
  },
  {
    title: "Вкладки з лінією",
    note: "Два слова як вкладки: вибрана — біла з товстою лінією знизу, решта форми — під ними.",
    render: (cur, set) => (
      <div role="radiogroup" className="grid grid-cols-2 border-b border-white/20">
        {KEYS.map((k) =>
          radio(k, cur, set, `-mb-px border-b-2 py-[14px] font-bold transition-colors ${cur === k ? "border-white text-white" : "border-transparent text-white/50 hover:text-white/80"}`, L[k]),
        )}
      </div>
    ),
  },
  {
    title: "Червона вибрана кнопка",
    note: "Вибрана — червона пігулка з тінню (як «Nächster Schritt»), інша — контурна біла.",
    render: (cur, set) => (
      <div role="radiogroup" className="grid grid-cols-2 gap-[10px]">
        {KEYS.map((k) =>
          radio(
            k,
            cur,
            set,
            `rounded-pill border py-[14px] font-bold transition-[background-color,border-color,box-shadow] ${cur === k ? "border-red bg-red text-white shadow-button-inset" : "border-white/40 text-white hover:border-white"}`,
            L[k],
          ),
        )}
      </div>
    ),
  },
  {
    title: "Іконки в кружках",
    note: "Кругла біла іконка над підписом (як кружки команди / соцмереж), вибрана — біла з синьою іконкою.",
    render: (cur, set) => (
      <div role="radiogroup" className="flex justify-center gap-10">
        {KEYS.map((k) =>
          radio(
            k,
            cur,
            set,
            "group flex flex-col items-center gap-3 text-white",
            <>
              <span className={`grid size-[60px] place-items-center rounded-full border transition-colors ${cur === k ? "border-white bg-white text-blue" : "border-white/40 text-white group-hover:border-white"}`}>
                {ICON[k]}
              </span>
              <span className={`font-bold ${cur === k ? "" : "text-white/70"}`}>{L[k]}</span>
            </>,
          ),
        )}
      </div>
    ),
  },
  {
    title: "Перемикач-тумблер",
    note: "Слова по боках і тумблер посередині (як «Externe Inhalte erlauben» у карті).",
    render: (cur, set) => (
      <div className="flex items-center justify-center gap-4 text-white">
        <button type="button" onClick={() => set("u")} className={`font-bold transition-colors ${cur === "u" ? "text-white" : "text-white/50"}`}>
          {L.u}
        </button>
        <button
          type="button"
          role="switch"
          aria-checked={cur === "p"}
          aria-label="Privatperson"
          onClick={() => set(cur === "u" ? "p" : "u")}
          className="relative h-7 w-[52px] rounded-full border border-white/40 bg-white/20"
        >
          <span className={`absolute top-[3px] left-[3px] size-5 rounded-full bg-white transition-transform duration-300 ${cur === "p" ? "translate-x-6" : ""}`} />
        </button>
        <button type="button" onClick={() => set("p")} className={`font-bold transition-colors ${cur === "p" ? "text-white" : "text-white/50"}`}>
          {L.p}
        </button>
      </div>
    ),
  },
  {
    title: "Питання-речення",
    note: "Без окремої підписки: «Ich bin [Unternehmen] / [Privatperson]» — слова-теги в реченні, як теги фільтра блогу.",
    render: (cur, set) => (
      <div role="radiogroup" className="flex flex-wrap items-center gap-[10px] text-white">
        <span className="text-[18px]">Ich frage an als</span>
        {KEYS.map((k) =>
          radio(
            k,
            cur,
            set,
            `border px-[14px] py-[7px] text-[14px] leading-5 font-bold transition-colors ${cur === k ? "border-white bg-white text-blue" : "border-white/30 bg-white/10 text-white hover:border-white/60"}`,
            L[k],
          ),
        )}
      </div>
    ),
  },
];

function Demo({ render }: { render: R }) {
  const [cur, setCur] = useState<K>("u");
  return (
    <div className="flex flex-col gap-[10px]">
      <p className="text-[14px] leading-5 text-white">Sie fragen an als:</p>
      {render(cur, setCur)}
      <p className="mt-3 text-[13px] text-white/50">
        Далі в формі: {cur === "u" ? "Rechtsform, Jahresumsatz" : "Einkunftsarten, Jahreseinkommen"} …
      </p>
    </div>
  );
}

export default function Toggles() {
  return (
    <div className="container-site grid gap-[30px] pb-[calc(var(--vs)*120px)] lg:grid-cols-2">
      {VARIANTS.map((v, i) => (
        <section key={v.title} aria-label={v.title} className="flex flex-col gap-5">
          <header className="flex flex-col gap-1">
            <h2 className="text-[18px] leading-[24px] font-extrabold tracking-[-0.05em] text-blue">
              U{i + 1} — {v.title}
            </h2>
            <p className="text-[14px] leading-5 text-dark/60">{v.note}</p>
          </header>
          <div className="bg-blue px-[30px] py-10 md:px-10">
            <Demo render={v.render} />
          </div>
        </section>
      ))}
    </div>
  );
}
