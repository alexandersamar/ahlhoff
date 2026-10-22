"use client";

import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";
import { ARTICLES_PER_PAGE, CATEGORIES, type Category } from "@/lib/blog";
import { revealDelay } from "@/lib/reveal";
import { blogPage } from "@/lib/routes";

type Item = { slug: string; category: Category; card: ReactNode; feature: ReactNode };

/**
 * Category filter (card bar with count tags), the newest article of the page as a large feature, the rest as a card grid,
 * page numbers below. `ARTICLES_PER_PAGE` per page: without a filter the pages are the static /blog/seite/<n>/ pages
 * (links, `page` = this one); with a filter the matching articles are paged in place (buttons, back to page 1 on every filter change).
 * Cards are rendered on the server and passed in.
 */
export default function BlogArchive({ items, page }: { items: Item[]; page: number }) {
  const [active, setActive] = useState<Category | null>(null);
  const [filterPage, setFilterPage] = useState(1);
  const top = useRef<HTMLDivElement>(null);
  const matching = active ? items.filter((i) => i.category === active) : items;
  const current = active ? filterPage : page;
  const pages = Math.ceil(matching.length / ARTICLES_PER_PAGE);
  const shown = matching.slice((current - 1) * ARTICLES_PER_PAGE, current * ARTICLES_PER_PAGE);

  const choose = (c: Category | null) => {
    setActive(c);
    setFilterPage(1);
  };
  // filtered paging happens in place: bring the filter bar back under the fixed header if it was scrolled past
  const goFiltered = (n: number) => {
    setFilterPage(n);
    const el = top.current;
    const header = document.querySelector("header")?.getBoundingClientRect().height ?? 0;
    if (el && el.getBoundingClientRect().top < header) window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - header - 20 });
  };
  const filters: (Category | null)[] = [null, ...CATEGORIES.filter((c) => items.some((i) => i.category === c))];

  return (
    <div ref={top} className="flex flex-col gap-[30px]">
      {/* client's pick (variant 10h of the former filter test page; panel colour = variant 5 of the colour test: blue 5 %,
          1px blue 20 % border inside the box (29/19 padding = 30/20 with the stroke), glass blur — set off from the white article
          cards): a bar — "Thema:", square tags with a count
          badge, the number of shown articles on the right. Label and count stay centred on the FIRST row of tags
          (h-9 = one 36px tag) however many rows wrap; phones: label + count are the first row, the tags full width below. */}
      <div role="group" aria-label="Nach Thema filtern" data-reveal className={`grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-x-5 gap-y-4 border border-blue/20 bg-blue/5 px-[29px] py-[19px] backdrop-blur-glass max-md:items-center`}>
        <span className="flex h-9 items-center text-label font-bold text-dark/60 uppercase max-md:h-auto">Thema:</span>
        <div className="flex flex-wrap gap-[6px] max-md:col-span-3 max-md:row-start-2">
          {filters.map((c) => {
            const on = c === active;
            const count = c ? items.filter((i) => i.category === c).length : items.length;
            return (
              <button
                key={c ?? "all"}
                type="button"
                aria-pressed={on}
                onClick={() => choose(c)}
                className={`group flex items-center gap-[10px] border py-[7px] pr-[6px] pl-[14px] text-[14px] leading-5 font-bold transition-[color,background-color,border-color,filter] ${
                  on ? "border-blue bg-blue text-white hover:brightness-110" : "border-blue/20 bg-blue/5 text-blue hover:border-red-dark/40 hover:bg-red-dark/5 hover:text-red-dark"
                }`}
              >
                {c ?? "Alle Themen"}
                {/* count badge, 18 high; hover = the tag's red-dark; active: white 10 % → 20 % on hover */}
                <span
                  className={`grid h-[18px] min-w-6 place-items-center px-[6px] text-[12px] leading-[18px] transition-colors ${
                    on ? "bg-white/10 text-white group-hover:bg-white/20" : "bg-blue/10 group-hover:bg-red-dark/10"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
        <span className="flex h-9 items-center text-[13px] leading-[18px] text-dark/60 max-md:col-start-3 max-md:row-start-1 max-md:h-auto">
          {matching.length} Artikel
        </span>
      </div>
      <div className="flex flex-col gap-[30px]" aria-live="polite">
        {shown[0] && (
          <div key={shown[0].slug} data-reveal style={revealDelay(100)}>
            {shown[0].feature}
          </div>
        )}
        {shown.length > 1 && (
          <ul className="grid gap-[10px] md:grid-cols-2 xl:grid-cols-3">
            {/* staggered per row (3 from xl) */}
            {shown.slice(1).map((i, k) => (
              <li key={i.slug} data-reveal style={revealDelay((k % 3) * 100)}>
                {i.card}
              </li>
            ))}
          </ul>
        )}
      </div>
      {pages > 1 && <Pagination pages={pages} current={current} href={active ? undefined : blogPage} onGo={goFiltered} />}
    </div>
  );
}

/** 1 … 4 5 6 … 12 — every page up to 7, otherwise the first, the last and the current one with its neighbours */
function pageItems(pages: number, current: number): (number | "…")[] {
  if (pages <= 7) return Array.from({ length: pages }, (_, i) => i + 1);
  const keep = [...new Set([1, current - 1, current, current + 1, pages])].filter((n) => n >= 1 && n <= pages).sort((a, b) => a - b);
  return keep.flatMap((n, i) => (i && n - keep[i - 1] > 1 ? [n - keep[i - 1] === 2 ? n - 1 : ("…" as const), n] : [n]));
}

/**
 * Page numbers (client's pick, variant 8 of the pagination test): the filter bar's panel (blue 5 %, 1px blue 20 % border inside,
 * glass blur) full width — "Neuere Artikel" left, the numbers as small filter tags in the middle (active = solid blue,
 * hover = red-dark), "Ältere Artikel" right (texts hidden on phones, arrows stay); faded on the first / last page.
 * `href` → links (static pages), otherwise buttons calling `onGo`.
 */
function Pagination({ pages, current, href, onGo }: { pages: number; current: number; href?: (n: number) => string; onGo: (n: number) => void }) {
  const control = (n: number, className: string, content: ReactNode, label: string, isCurrent = false) =>
    href ? (
      <Link href={href(n)} aria-label={label} aria-current={isCurrent ? "page" : undefined} className={className}>
        {content}
      </Link>
    ) : (
      <button type="button" onClick={() => onGo(n)} aria-label={label} aria-current={isCurrent ? "page" : undefined} className={className}>
        {content}
      </button>
    );

  const step = (dir: "prev" | "next") => {
    const n = dir === "prev" ? current - 1 : current + 1;
    const text = dir === "prev" ? "Neuere Artikel" : "Ältere Artikel";
    // the slider arrow file, tinted with the text colour through a mask
    const icon = (
      <span
        aria-hidden
        className="block h-[14.3536px] w-[15.8107px] shrink-0 bg-current"
        style={{ mask: `url(/images/specializations/arrow-${dir}.svg) center / 100% 100% no-repeat` }}
      />
    );
    const content = (
      <>
        {dir === "prev" && icon}
        <span className="max-md:hidden">{text}</span>
        {dir === "next" && icon}
      </>
    );
    const cls = "flex items-center gap-[10px] text-[14px] leading-5 font-bold text-blue transition-colors";
    return n < 1 || n > pages ? (
      <span aria-hidden className={`${cls} opacity-30`}>
        {content}
      </span>
    ) : (
      control(n, `${cls} hover:text-red-dark`, content, text)
    );
  };

  return (
    <nav
      aria-label="Seiten"
      data-reveal
      className="flex items-center justify-between gap-5 border border-blue/20 bg-blue/5 px-[29px] py-[19px] backdrop-blur-glass max-md:px-[19px]"
    >
      {step("prev")}
      <ul className="flex items-center gap-[6px]">
        {pageItems(pages, current).map((n, k) => (
          <li key={n === "…" ? `gap${k}` : n}>
            {n === "…" ? (
              <span aria-hidden className="grid w-6 place-items-center text-[14px] leading-5 font-bold text-dark/40">
                …
              </span>
            ) : (
              control(
                n,
                `grid h-9 min-w-9 place-items-center border px-2 text-[14px] leading-5 font-bold transition-[color,background-color,border-color] ${
                  n === current
                    ? "pointer-events-none border-blue bg-blue text-white"
                    : "border-blue/20 bg-blue/5 text-blue hover:border-red-dark/40 hover:bg-red-dark/5 hover:text-red-dark"
                }`,
                String(n).padStart(2, "0"),
                `Seite ${n}`,
                n === current,
              )
            )}
          </li>
        ))}
      </ul>
      {step("next")}
    </nav>
  );
}
