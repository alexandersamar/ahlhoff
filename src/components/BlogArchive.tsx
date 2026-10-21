"use client";

import { useState, type ReactNode } from "react";
import { CATEGORIES, type Category } from "@/lib/blog";

type Item = { slug: string; category: Category; card: ReactNode; feature: ReactNode };

/**
 * Category filter (pills), the newest matching article as a large feature, the rest as a card grid.
 * Cards are rendered on the server and passed in.
 */
export default function BlogArchive({ items }: { items: Item[] }) {
  const [active, setActive] = useState<Category | null>(null);
  const shown = active ? items.filter((i) => i.category === active) : items;
  const filters: (Category | null)[] = [null, ...CATEGORIES.filter((c) => items.some((i) => i.category === c))];

  return (
    <div className="flex flex-col gap-[30px]">
      <div role="group" aria-label="Nach Thema filtern" className="flex flex-wrap justify-center gap-[10px]">
        {filters.map((c) => {
          const on = c === active;
          return (
            <button
              key={c ?? "all"}
              type="button"
              aria-pressed={on}
              onClick={() => setActive(c)}
              className={`rounded-pill border px-[24px] py-[14px] text-body font-bold transition-colors ${
                on
                  ? "border-blue bg-blue text-white"
                  : "border-blue/40 bg-white/40 text-blue backdrop-blur-glass hover:border-red-dark/40 hover:bg-red-dark/5 hover:text-red-dark"
              }`}
            >
              {c ?? "Alle Themen"}
            </button>
          );
        })}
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
