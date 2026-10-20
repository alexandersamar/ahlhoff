"use client";

import { useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import CarouselNav from "@/components/CarouselNav";
import { revealDelay } from "@/lib/reveal";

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
 * Team cards. From xl: a row of 3. Below xl a slider: a track of cards sliding as a strip (700ms, ease-out-soft) —
 * 2 cards per view on the 960 step (lg), 1 on 660 and phones. Controls below (CarouselNav) + swipe.
 */
export default function TeamCards({ cards }: { cards: { key: string; node: ReactNode }[] }) {
  const perView = useSyncExternalStore(subscribe, getPerView, () => 1);
  const positions = cards.length - perView + 1;
  const [index, setIndex] = useState(0);
  const active = Math.min(index, positions - 1);
  const touchX = useRef<number | null>(null);

  const go = (i: number) => setIndex((i + positions) % positions);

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
          if (Math.abs(dx) > 50) go(active + (dx < 0 ? 1 : -1));
        }}
      >
        <ul
          id="team-cards"
          aria-roledescription="Karussell"
          className="flex gap-[10px] transition-[translate] duration-700 ease-out-soft max-xl:translate-x-(--x) motion-reduce:transition-none xl:grid xl:grid-cols-3"
          // one step = a card + the 10px gap = (track width + 10px) / cards per view
          style={{ "--x": `calc(${-active} * (100% + 10px) / ${perView})` } as CSSProperties}
        >
          {cards.map((card, i) => {
            const out = i < active || i >= active + perView;
            return (
              <li
                key={card.key}
                className={`w-full shrink-0 transition-[opacity,visibility] duration-500 ease-out-soft lg:w-[calc(50%-5px)] xl:w-full ${
                  out ? "max-xl:invisible max-xl:opacity-0" : ""
                }`}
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
        label="Teammitglied"
        controlsId="team-cards"
        className="-mt-5 md:-mt-2.5 xl:hidden"
      />
    </>
  );
}
