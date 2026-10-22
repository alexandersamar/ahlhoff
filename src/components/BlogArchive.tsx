"use client";

import { useState, type ReactNode } from "react";
import { CATEGORIES, type Category } from "@/lib/blog";

type Item = { slug: string; category: Category; card: ReactNode; feature: ReactNode };

/**
 * Category filter (card bar with count tags), the newest matching article as a large feature, the rest as a card grid.
 * Cards are rendered on the server and passed in.
 */
export default function BlogArchive({ items }: { items: Item[] }) {
  const [active, setActive] = useState<Category | null>(null);
  const shown = active ? items.filter((i) => i.category === active) : items;
  const filters: (Category | null)[] = [null, ...CATEGORIES.filter((c) => items.some((i) => i.category === c))];

  return (
    <div className="flex flex-col gap-[30px]">
      {/* client's pick (variant 10h of the former filter test page; panel colour = variant 5 of the colour test: blue 5 %,
          1px blue 20 % border inside the box (29/19 padding = 30/20 with the stroke), glass blur — set off from the white article
          cards): a bar — "Thema:", square tags with a count
          badge, the number of shown articles on the right. Label and count stay centred on the FIRST row of tags
          (h-9 = one 36px tag) however many rows wrap; phones: label + count are the first row, the tags full width below. */}
      <div role="group" aria-label="Nach Thema filtern" className={`grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-x-5 gap-y-4 border border-blue/20 bg-blue/5 px-[29px] py-[19px] backdrop-blur-glass max-md:items-center`}>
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
                onClick={() => setActive(c)}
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
          {shown.length} Artikel
        </span>
      </div>
      <div className="flex flex-col gap-[10px]" aria-live="polite">
        {shown[0] && <div key={shown[0].slug}>{shown[0].feature}</div>}
        {shown.length > 1 && (
          <ul className="grid gap-[10px] md:grid-cols-2 xl:grid-cols-3">
            {shown.slice(1).map((i) => (
              <li key={i.slug}>{i.card}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
