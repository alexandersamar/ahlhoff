"use client";

import { useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import CarouselNav from "@/components/CarouselNav";
import { revealDelay } from "@/lib/reveal";
import { SLIDE_MOTION_BELOW_LG, SLIDE_POS_BELOW_LG, slideState } from "@/components/SlideMotion";
import { useLocale } from "@/lib/use-locale";

const LG = "(min-width: 1024px)";
const XL = "(min-width: 1280px)";
const subscribe = (cb: () => void) => {
  const mqs = [matchMedia(LG), matchMedia(XL)];
  mqs.forEach((mq) => mq.addEventListener("change", cb));
  return () => mqs.forEach((mq) => mq.removeEventListener("change", cb));
};
// cards per view: 3 (row, no slider) from xl, 2 on lg, 1 below
const getPerView = () => (matchMedia(XL).matches ? 3 : matchMedia(LG).matches ? 2 : 1);

/**
 * Team cards. From xl: a row of 3. 960: a strip slider (700ms, ease-out-soft), 2 cards per view.
 * 660 and phones (1 per view): the Leistungen motion — cards stacked in one cell, the active one drives in from the side
 * of travel and its parts rise in (RiseBelowLg in MemberCard). Controls below (CarouselNav) + swipe.
 */
export default function TeamCards({ cards }: { cards: { key: string; node: ReactNode }[] }) {
  const locale = useLocale();
  const perView = useSyncExternalStore(subscribe, getPerView, () => 1);
  const positions = cards.length - perView + 1;
  const [index, setIndex] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [dir, setDir] = useState<1 | -1>(1);
  const active = Math.min(index, positions - 1);
  const touchX = useRef<number | null>(null);

  const go = (i: number, direction?: 1 | -1) => {
    const next = (i + positions) % positions;
    if (next === active) return;
    setDir(direction ?? (i > active ? 1 : -1));
    setPrev(active);
    setIndex(next);
  };

  return (
    <>
      {/* no clipping (it would cut the card shadows): cards outside the view fade out instead; the page itself clips
          the strip horizontally (html overflow-x: clip) */}
      <div
        onTouchStart={(e) => {
          touchX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          touchX.current = null;
          if (Math.abs(dx) > 50) go(active + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
        }}
      >
        <ul
          id="team-cards"
          aria-roledescription="Karussell"
          className="flex gap-[10px] transition-[translate] duration-700 ease-out-soft max-lg:grid motion-reduce:transition-none lg:max-xl:translate-x-(--x) xl:grid xl:grid-cols-3"
          // one step = a card + the 10px gap = (track width + 10px) / cards per view
          style={{ "--x": `calc(${-active} * (100% + 10px) / ${perView})`, "--dir": dir } as CSSProperties}
        >
          {cards.map((card, i) => {
            const out = i < active || i >= active + perView;
            const state = slideState(i, active, prev);
            return (
              <li
                key={card.key}
                data-state={state}
                className={`w-full shrink-0 transition-[opacity,visibility] duration-500 ease-out-soft lg:w-[calc(50%-5px)] xl:w-full ${
                  out ? "lg:max-xl:invisible lg:max-xl:opacity-0" : ""
                } ${SLIDE_MOTION_BELOW_LG} ${SLIDE_POS_BELOW_LG[state]}`}
                aria-hidden={out ? true : undefined}
              >
                {/* reveal on an inner wrapper: the li's own opacity drives the slider fade */}
                <div className="h-full" data-reveal style={revealDelay(i * 100)}>
                  {card.node}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
      {/* 20 below the cards on phones, 30 on 660 / 960 (the column gap there is 40) */}
      <CarouselNav
        count={positions}
        active={active}
        onGo={go}
        label={locale === "en" ? "team member" : "Teammitglied"}
        controlsId="team-cards"
        className="-mt-5 md:-mt-2.5 xl:hidden"
      />
    </>
  );
}
