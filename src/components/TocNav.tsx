"use client";

import { useEffect, useState } from "react";

export type TocItem = { id: string; label: string };

/**
 * "Inhaltsübersicht": links to the page's H2s; the section currently being read is highlighted (the last heading
 * above the upper third of the viewport). Clicks go through AnchorScroll's smooth header-aware scroll.
 */
export default function TocNav({ items, title = "Inhaltsübersicht" }: { items: TocItem[]; title?: string }) {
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
        <span aria-hidden className="h-px w-5 bg-current" />
        {title}
      </p>
      <ol className="flex flex-col border-l border-blue/20">
        {items.map((item) => {
          const on = item.id === active;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={on ? "location" : undefined}
                className={`-ml-px block border-l py-2 pl-4 text-[15px] leading-[20px] tracking-[-0.03em] transition-colors ${
                  on ? "border-blue font-bold text-blue" : "border-transparent text-dark/60 hover:text-blue"
                }`}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
