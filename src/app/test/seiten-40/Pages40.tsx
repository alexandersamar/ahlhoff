"use client";

import { useState } from "react";

type Mode = "now" | "noNeighbours" | "small" | "counter";

/** 1 … 19 20 21 … 40 (as in BlogArchive); `around` = neighbours on each side of the current page */
function pageItems(pages: number, current: number, around = 1): (number | "…")[] {
  if (pages <= 7) return Array.from({ length: pages }, (_, i) => i + 1);
  const near = Array.from({ length: around * 2 + 1 }, (_, i) => current - around + i);
  const keep = [...new Set([1, ...near, pages])].filter((n) => n >= 1 && n <= pages).sort((a, b) => a - b);
  return keep.flatMap((n, i) => (i && n - keep[i - 1] > 1 ? [n - keep[i - 1] === 2 ? n - 1 : ("…" as const), n] : [n]));
}

/** a copy of the blog Pagination (variant 2) with the phone options */
function Pagination({ pages, current, go, mode }: { pages: number; current: number; go: (n: number) => void; mode: Mode }) {
  const size = mode === "small" ? "size-9" : "size-11";
  const CIRCLE = `grid ${size} place-items-center rounded-full transition-[color,background-color,box-shadow]`;
  const step = (dir: "prev" | "next") => {
    const n = dir === "prev" ? current - 1 : current + 1;
    const icon = (
      <span
        aria-hidden
        className="block h-[14.3536px] w-[15.8107px] bg-current"
        style={{ mask: `url(/images/specializations/arrow-${dir}.svg) center / 100% 100% no-repeat` }}
      />
    );
    return n < 1 || n > pages ? (
      <span aria-hidden className={`${CIRCLE} text-blue opacity-30`}>{icon}</span>
    ) : (
      <button type="button" onClick={() => go(n)} className={`${CIRCLE} text-blue hover:bg-red-dark/5 hover:text-red-dark`}>
        {icon}
      </button>
    );
  };
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="flex items-center gap-1 rounded-pill bg-white p-1 whitespace-nowrap shadow-3">
      {step("prev")}
      {mode === "counter" ? (
        <span className="px-3 text-[14px] leading-5 font-bold text-dark/60">
          <span className="text-blue">{pad(current)}</span> / {pad(pages)}
        </span>
      ) : (
        <ul className="flex items-center gap-1">
          {pageItems(pages, current, mode === "noNeighbours" ? 0 : 1).map((n, k) => (
            <li key={n === "…" ? `gap${k}` : n}>
              {n === "…" ? (
                <span className="grid w-6 place-items-center text-[14px] leading-5 font-bold text-dark/40">…</span>
              ) : (
                <button
                  type="button"
                  onClick={() => go(n)}
                  className={`${CIRCLE} text-[14px] leading-5 font-bold ${
                    n === current ? "pointer-events-none bg-blue text-white shadow-button-inset" : "text-dark/60 hover:bg-red-dark/5 hover:text-red-dark"
                  }`}
                >
                  {pad(n)}
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
      {step("next")}
    </div>
  );
}

const ROWS: { title: string; note: string; desktop: Mode; phone: Mode }[] = [
  { title: "Зараз", note: "Як на сайті зараз. Посередині (сторінка 20) на телефоні не вміщується.", desktop: "now", phone: "now" },
  { title: "Варіант 1 — без сусідніх номерів на телефоні", note: "На телефоні лише 01 … 20 … 40; на комп'ютері як зараз.", desktop: "now", phone: "noNeighbours" },
  { title: "Варіант 2 — менші кружки на телефоні", note: "На телефоні кружки 36 px замість 44; номери ті самі.", desktop: "now", phone: "small" },
  { title: "Варіант 3 — лічильник на телефоні", note: "На телефоні «← 20 / 40 →» без номерів; на комп'ютері як зараз.", desktop: "now", phone: "counter" },
];

function Row({ desktop, phone }: { desktop: Mode; phone: Mode }) {
  const [current, setCurrent] = useState(20);
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap gap-[6px]">
        {[1, 3, 20, 38, 40].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => setCurrent(n)}
            className={`border px-3 py-1 text-[13px] font-bold transition-colors ${n === current ? "border-blue bg-blue text-white" : "border-blue/20 text-blue hover:text-red-dark"}`}
          >
            стор. {n}
          </button>
        ))}
      </div>
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto]">
        <div className="flex flex-col items-center gap-3">
          <span className="text-label font-bold text-dark/60 uppercase">Комп&apos;ютер</span>
          <Pagination pages={40} current={current} go={setCurrent} mode={desktop} />
        </div>
        <div className="flex flex-col items-center gap-3">
          <span className="text-label font-bold text-dark/60 uppercase">Телефон 390</span>
          {/* the phone content width; the red line marks its right edge */}
          <div className="relative flex w-[350px] justify-center border-r-2 border-red py-5">
            <Pagination pages={40} current={current} go={setCurrent} mode={phone} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Pages40() {
  return (
    <>
      {ROWS.map((r, i) => (
        <section key={r.title} aria-labelledby={`r${i}`} className="flex flex-col gap-[30px] border-t border-dark/10 py-(--hg)">
          <header className="container-site flex flex-col gap-1">
            <h2 id={`r${i}`} className="text-[18px] leading-[24px] font-extrabold tracking-[-0.05em] text-blue 2xl:text-[20px] 2xl:leading-[26px]">
              {r.title}
            </h2>
            <p className="text-[14px] leading-5 text-dark/60">{r.note}</p>
          </header>
          <div className="container-site">
            <Row desktop={r.desktop} phone={r.phone} />
          </div>
        </section>
      ))}
    </>
  );
}
