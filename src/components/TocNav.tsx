"use client";

import { useEffect, useState } from "react";
import { useLocale } from "@/lib/use-locale";

export type TocItem = { id: string; label: string };

/**
 * "Inhaltsübersicht": links to the page's H2s; the section currently being read is highlighted (the last heading
 * above the upper third of the viewport). Clicks go through AnchorScroll's smooth header-aware scroll.
 */
export default function TocNav({ items, title }: { items: TocItem[]; title?: string }) {
  const locale = useLocale();
  title ??= locale === "en" ? "Contents" : "Inhaltsübersicht";
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const update = () => {
      const line = innerHeight / 3;
      let current = items[0]?.id;
      for (const { id } of items) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, [items]);

  return (
    <nav aria-label={title} className="flex flex-col gap-4">
      <p className="flex items-center gap-[10px] text-label font-bold text-blue uppercase">
        <span aria-hidden className="h-px w-5 shrink-0 bg-current" />
        {title}
      </p>
      <ol className="flex flex-col border-l border-blue/20">
        {items.map((item, i) => {
          const on = item.id === active;
          return (
            <li key={item.id}>
              {/* client's pick (variant 4b of the former TOC test page): number 01–05, active = blue line + light blue row + bold blue */}
              <a
                href={`#${item.id}`}
                aria-current={on ? "location" : undefined}
                className={`group -ml-px flex items-baseline gap-[14px] border-l py-2 pr-4 pl-4 text-body tracking-[-0.03em] transition-colors ${
                  on ? "border-blue bg-blue/5 font-bold text-blue" : "border-transparent text-dark/60 hover:text-blue"
                }`}
              >
                <span className={`shrink-0 font-bold transition-colors ${on ? "text-blue" : "text-blue/40 group-hover:text-blue"}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                {/* narrow column on the 960 step: long words break by syllable instead of running into the right padding */}
                <span className="min-w-0 hyphens-auto">{item.label}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
