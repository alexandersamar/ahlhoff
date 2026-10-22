"use client";

import { useState, type ReactNode } from "react";

type P = { total: number; current: number; go: (n: number) => void };

/** the slider arrow file, tinted with currentColor via a mask */
function Arrow({ dir, className = "" }: { dir: "prev" | "next"; className?: string }) {
  return (
    <span
      aria-hidden
      className={`block h-[14.3536px] w-[15.8107px] bg-current ${className}`}
      style={{ mask: `url(/images/specializations/arrow-${dir}.svg) center / 100% 100% no-repeat` }}
    />
  );
}

/** 1 … 3 4 5 … 12 — all pages up to 7, otherwise first, last and the neighbours of the current one */
function items(total: number, current: number): (number | "…")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const set = [1, total, current - 1, current, current + 1].filter((n) => n >= 1 && n <= total);
  const sorted = [...new Set(set)].sort((a, b) => a - b);
  const out: (number | "…")[] = [];
  sorted.forEach((n, i) => {
    if (i && n - sorted[i - 1] > 1) out.push(n - sorted[i - 1] === 2 ? n - 1 : "…");
    out.push(n);
  });
  return out;
}

const pad = (n: number) => String(n).padStart(2, "0");
const DOTS = (k: number) => (
  <span key={`d${k}`} className="grid w-6 place-items-center text-[14px] font-bold text-dark/40">
    …
  </span>
);

function Numbers({ total, current, go, cls, on, off, format = pad, gap = "gap-[6px]" }: P & { cls: string; on: string; off: string; format?: (n: number) => string; gap?: string }) {
  return (
    <div className={`flex items-center ${gap}`}>
      {items(total, current).map((n, k) =>
        n === "…" ? (
          DOTS(k)
        ) : (
          <button key={n} type="button" onClick={() => go(n)} aria-current={n === current ? "page" : undefined} className={`${cls} ${n === current ? on : off}`}>
            {format(n)}
          </button>
        ),
      )}
    </div>
  );
}

const PILL_ARROW = (dir: "prev" | "next", { total, current, go }: P) => {
  const n = dir === "prev" ? current - 1 : current + 1;
  const off = n < 1 || n > total;
  return (
    <button
      type="button"
      disabled={off}
      onClick={() => go(n)}
      aria-label={dir === "prev" ? "Vorherige Seite" : "Nächste Seite"}
      className="flex h-[44px] w-[64px] items-center justify-center rounded-pill bg-blue text-white shadow-button-inset transition-[background-color,box-shadow,opacity] not-disabled:hover:bg-red-dark not-disabled:hover:shadow-button-inset-hover disabled:opacity-30"
    >
      <Arrow dir={dir} />
    </button>
  );
};

const VARIANTS: { title: string; note: string; render: (p: P) => ReactNode }[] = [
  {
    title: "Кружечки",
    note: "Круглі номери 44 px, як соцкнопки у футері; поточний — синій із внутрішньою тінню. Стрілки — такі самі кола.",
    render: (p) => {
      const circle = "grid size-11 place-items-center rounded-full text-[14px] leading-5 font-bold transition-[color,background-color,box-shadow,border-color]";
      const arrow = (dir: "prev" | "next") => {
        const n = dir === "prev" ? p.current - 1 : p.current + 1;
        return (
          <button type="button" disabled={n < 1 || n > p.total} onClick={() => p.go(n)} aria-label={dir} className={`${circle} border border-blue/20 bg-white text-blue not-disabled:hover:border-red-dark/40 not-disabled:hover:text-red-dark disabled:opacity-30`}>
            <Arrow dir={dir} />
          </button>
        );
      };
      return (
        <div className="flex items-center gap-[10px]">
          {arrow("prev")}
          <Numbers {...p} cls={circle} on="bg-blue text-white shadow-button-inset" off="text-blue hover:bg-red-dark/5 hover:text-red-dark" />
          {arrow("next")}
        </div>
      );
    },
  },
  {
    title: "Одна біла «пігулка»",
    note: "Усі номери в одній білій заокругленій панелі (як картка, тінь shadow-3); поточний — синій кружечок усередині.",
    render: (p) => (
      <div className="flex items-center gap-1 rounded-pill bg-white p-1 shadow-3">
        {(["prev", "next"] as const).slice(0, 1).map((d) => (
          <button key={d} type="button" disabled={p.current === 1} onClick={() => p.go(p.current - 1)} className="grid size-11 place-items-center rounded-full text-blue transition-colors not-disabled:hover:bg-red-dark/5 not-disabled:hover:text-red-dark disabled:opacity-30">
            <Arrow dir="prev" />
          </button>
        ))}
        <Numbers {...p} gap="gap-1" cls="grid size-11 place-items-center rounded-full text-[14px] leading-5 font-bold transition-colors" on="bg-blue text-white shadow-button-inset" off="text-dark/60 hover:text-red-dark" />
        <button type="button" disabled={p.current === p.total} onClick={() => p.go(p.current + 1)} className="grid size-11 place-items-center rounded-full text-blue transition-colors not-disabled:hover:bg-red-dark/5 not-disabled:hover:text-red-dark disabled:opacity-30">
          <Arrow dir="next" />
        </button>
      </div>
    ),
  },
  {
    title: "Як меню: текст і підкреслення",
    note: "Без рамок і фону: номери звичайним текстом, поточний — синій із лінією знизу, як активний пункт меню в шапці. «Zurück» / «Weiter» текстом.",
    render: (p) => {
      const link = (dir: "prev" | "next") => {
        const n = dir === "prev" ? p.current - 1 : p.current + 1;
        return (
          <button type="button" disabled={n < 1 || n > p.total} onClick={() => p.go(n)} className="flex items-center gap-[10px] text-[16px] leading-5 font-bold text-blue transition-colors not-disabled:hover:text-red-dark disabled:opacity-30">
            {dir === "prev" && <Arrow dir="prev" />}
            {dir === "prev" ? "Zurück" : "Weiter"}
            {dir === "next" && <Arrow dir="next" />}
          </button>
        );
      };
      return (
        <div className="flex items-center gap-10 max-md:gap-6">
          {link("prev")}
          <Numbers {...p} gap="gap-5" cls="border-b py-2 text-[16px] leading-5 transition-colors" on="border-blue font-bold text-blue" off="border-transparent text-dark hover:text-blue" format={String} />
          {link("next")}
        </div>
      );
    },
  },
  {
    title: "«Seite 2 von 5» між кнопками",
    note: "Без номерів: дві контурні кнопки-пігулки «Neuere Artikel» / «Ältere Artikel» (як «Kontakt aufnehmen») і лічильник посередині.",
    render: (p) => {
      const btn = (dir: "prev" | "next") => {
        const n = dir === "prev" ? p.current - 1 : p.current + 1;
        return (
          <button type="button" disabled={n < 1 || n > p.total} onClick={() => p.go(n)} className="flex h-[50px] items-center gap-[10px] rounded-pill border border-blue/40 px-6 text-[16px] font-bold text-blue transition-colors not-disabled:hover:border-red-dark/40 not-disabled:hover:bg-red-dark/5 not-disabled:hover:text-red-dark disabled:opacity-30 max-md:px-4">
            {dir === "prev" && <Arrow dir="prev" />}
            <span className="max-md:hidden">{dir === "prev" ? "Neuere Artikel" : "Ältere Artikel"}</span>
            {dir === "next" && <Arrow dir="next" />}
          </button>
        );
      };
      return (
        <div className="flex items-center gap-8 max-md:gap-5">
          {btn("prev")}
          <span className="text-[14px] leading-5 text-dark/60">
            Seite <b className="text-dark">{p.current}</b> von {p.total}
          </span>
          {btn("next")}
        </div>
      );
    },
  },
  {
    title: "Крапки як у слайдерах",
    note: "Стрілки й крапки точно як у «Spezialgebiete» (поточна — червона риска). Номерів не видно, лише позиція.",
    render: (p) => (
      <div className="flex items-center gap-6">
        {PILL_ARROW("prev", p)}
        <div className="flex items-center gap-[10px]">
          {Array.from({ length: p.total }, (_, i) => i + 1).map((n) => (
            <button key={n} type="button" onClick={() => p.go(n)} aria-label={`Seite ${n}`} className="group py-3">
              <span className={`block h-2 rounded-[8px] transition-all duration-300 ${n === p.current ? "w-6 bg-red" : "w-2 bg-dark/10 group-hover:bg-dark/30"}`} />
            </button>
          ))}
        </div>
        {PILL_ARROW("next", p)}
      </div>
    ),
  },
  {
    title: "Великі цифри «02 / 05»",
    note: "Редакційний стиль: великі цифри шрифтом заголовків (Barlow Condensed), поточна синя, загальна кількість сіра. По боках — стрілки-пігулки.",
    render: (p) => (
      <div className="flex items-center gap-8">
        {PILL_ARROW("prev", p)}
        <span className="font-display text-[56px] leading-[56px] font-bold tracking-[-0.05em] uppercase">
          <span className="text-blue">{pad(p.current)}</span>
          <span className="text-dark/20"> / {pad(p.total)}</span>
        </span>
        {PILL_ARROW("next", p)}
      </div>
    ),
  },
  {
    title: "Шкала-прогрес",
    note: "Тонка лінія на всю ширину, поділена на сегменти-сторінки; пройдені — сині. Під нею номери і стрілки по краях.",
    render: (p) => (
      <div className="flex w-full flex-col gap-4">
        <div className="flex gap-[6px]">
          {Array.from({ length: p.total }, (_, i) => i + 1).map((n) => (
            <button key={n} type="button" onClick={() => p.go(n)} aria-label={`Seite ${n}`} className="group flex-1 py-2">
              <span className={`block h-1 transition-colors ${n <= p.current ? "bg-blue" : "bg-blue/15 group-hover:bg-red-dark/40"}`} />
            </button>
          ))}
        </div>
        <div className="flex items-center justify-between">
          {PILL_ARROW("prev", p)}
          <span className="text-label font-bold text-dark/60 uppercase">
            Seite <span className="text-blue">{pad(p.current)}</span> / {pad(p.total)}
          </span>
          {PILL_ARROW("next", p)}
        </div>
      </div>
    ),
  },
  {
    title: "Панель як у фільтра",
    note: "Та сама панель, що й «Thema:» (blue 5 %, рамка, розмиття) на всю ширину: зліва «Neuere Artikel», посередині номери, справа «Ältere Artikel». Фільтр і пагінація — пара.",
    render: (p) => {
      const link = (dir: "prev" | "next") => {
        const n = dir === "prev" ? p.current - 1 : p.current + 1;
        return (
          <button type="button" disabled={n < 1 || n > p.total} onClick={() => p.go(n)} className="flex items-center gap-[10px] text-[14px] leading-5 font-bold text-blue transition-colors not-disabled:hover:text-red-dark disabled:opacity-30">
            {dir === "prev" && <Arrow dir="prev" />}
            <span className="max-md:hidden">{dir === "prev" ? "Neuere Artikel" : "Ältere Artikel"}</span>
            {dir === "next" && <Arrow dir="next" />}
          </button>
        );
      };
      return (
        <div className="flex w-full items-center justify-between gap-5 border border-blue/20 bg-blue/5 px-[29px] py-[19px] backdrop-blur-glass max-md:px-[19px]">
          {link("prev")}
          <Numbers {...p} cls="grid h-9 min-w-9 place-items-center border px-2 text-[14px] leading-5 font-bold transition-[color,background-color,border-color]" on="border-blue bg-blue text-white" off="border-blue/20 bg-blue/5 text-blue hover:border-red-dark/40 hover:bg-red-dark/5 hover:text-red-dark" />
          {link("next")}
        </div>
      );
    },
  },
  {
    title: "Великі кнопки «назад / далі» з заголовками",
    note: "Дві білі картки на всю ширину: «← Neuere Artikel · Seite 1» і «Ältere Artikel · Seite 3 →», між ними номери. Як навігація між розділами в довідниках.",
    render: (p) => {
      const card = (dir: "prev" | "next") => {
        const n = dir === "prev" ? p.current - 1 : p.current + 1;
        const off = n < 1 || n > p.total;
        return (
          <button type="button" disabled={off} onClick={() => p.go(n)} className={`group flex flex-1 items-center gap-5 border border-blue/20 bg-white px-[29px] py-[19px] transition-[border-color,opacity] not-disabled:hover:border-red-dark/40 disabled:opacity-30 max-md:px-[19px] ${dir === "next" ? "flex-row-reverse text-right" : "text-left"}`}>
            <span className="text-blue transition-colors group-not-disabled:group-hover:text-red-dark">
              <Arrow dir={dir} />
            </span>
            <span className="flex flex-col gap-1">
              <span className="text-[13px] leading-[18px] text-dark/60">{off ? "—" : `Seite ${n}`}</span>
              <span className="text-[16px] leading-5 font-bold text-dark max-md:text-[14px]">{dir === "prev" ? "Neuere Artikel" : "Ältere Artikel"}</span>
            </span>
          </button>
        );
      };
      return (
        <div className="flex w-full flex-col gap-5">
          <div className="flex gap-[10px]">
            {card("prev")}
            {card("next")}
          </div>
          <div className="flex justify-center">
            <Numbers {...p} cls="grid size-9 place-items-center text-[14px] leading-5 font-bold transition-colors" on="bg-blue text-white" off="text-dark/60 hover:text-red-dark" />
          </div>
        </div>
      );
    },
  },
  {
    title: "Вкладки з лінією зверху",
    note: "Номери під тонкою лінією на всю ширину; у поточного лінія товстіша й синя (як активний пункт змісту, тільки горизонтально). Стрілки — пігулки по краях.",
    render: (p) => (
      <div className="flex w-full items-start justify-between gap-5 border-t border-dark/10">
        <div className="pt-5">{PILL_ARROW("prev", p)}</div>
        <div className="flex">
          {items(p.total, p.current).map((n, k) =>
            n === "…" ? (
              <span key={`d${k}`} className="px-3 pt-[30px] text-[14px] font-bold text-dark/40">…</span>
            ) : (
              <button key={n} type="button" onClick={() => p.go(n)} className={`-mt-px border-t-2 px-4 pt-[30px] text-[14px] leading-5 font-bold transition-colors max-md:px-2 ${n === p.current ? "border-blue text-blue" : "border-transparent text-dark/60 hover:border-red-dark/40 hover:text-red-dark"}`}>
                {pad(n)}
              </button>
            ),
          )}
        </div>
        <div className="pt-5">{PILL_ARROW("next", p)}</div>
      </div>
    ),
  },
];

function Demo({ total, render }: { total: number; render: (p: P) => ReactNode }) {
  const [current, setCurrent] = useState(2);
  const c = Math.min(current, total);
  return <div className="flex justify-center">{render({ total, current: c, go: setCurrent })}</div>;
}

export default function PaginationVariants() {
  const [total, setTotal] = useState(5);
  return (
    <>
      <div className="sticky top-[90px] z-10 container-site pb-5">
        <div className="flex w-fit items-center gap-[10px] border border-blue/20 bg-light/80 px-[19px] py-[9px] backdrop-blur-glass">
          <span className="text-label font-bold text-dark/60 uppercase">Сторінок:</span>
          {[2, 5, 12].map((n) => (
            <button key={n} type="button" onClick={() => setTotal(n)} className={`border px-3 py-1 text-[14px] font-bold transition-colors ${n === total ? "border-blue bg-blue text-white" : "border-blue/20 text-blue hover:text-red-dark"}`}>
              {n}
            </button>
          ))}
        </div>
      </div>
      {VARIANTS.map((v, i) => (
        <section key={v.title} aria-labelledby={`p${i}`} className="flex flex-col gap-[30px] border-t border-dark/10 py-(--hg)">
          <header className="container-site flex flex-col gap-1">
            <h2 id={`p${i}`} className="text-[18px] leading-[24px] font-extrabold tracking-[-0.05em] text-blue 2xl:text-[20px] 2xl:leading-[26px]">
              Варіант {i + 1} — {v.title}
            </h2>
            <p className="text-[14px] leading-5 text-dark/60">{v.note}</p>
          </header>
          <div className="container-site">
            <Demo key={total} total={total} render={v.render} />
          </div>
        </section>
      ))}
    </>
  );
}
