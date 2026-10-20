"use client";

import { useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import CarouselNav from "@/components/CarouselNav";
import { revealDelay } from "@/lib/reveal";

const LG = "(min-width: 1024px)";
const subscribe = (cb: () => void) => {
  const mq = matchMedia(LG);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

/**
 * Team cards. From xl: a row of 3. Below xl a slider: a track of cards sliding as a strip (700ms, ease-out-soft) —
 * 2 cards per view on the 960 step (lg), 1 on 660 and phones. Controls below (CarouselNav) + swipe.
 */
export default function TeamCards({ cards }: { cards: { key: string; node: ReactNode }[] }) {
  const perView = useSyncExternalStore(subscribe, () => (matchMedia(LG).matches ? 2 : 1), () => 1);
  const positions = cards.length - perView + 1;
  const [index, setIndex] = useState(0);
  const active = Math.min(index, positions - 1);
  const touchX = useRef<number | null>(null);

  const go = (i: number) => setIndex((i + positions) % positions);

  return (
    <>
      {/* vertical padding keeps the card shadows inside the clipped viewport */}
      <div
        className="max-xl:-my-5 max-xl:overflow-hidden max-xl:py-5"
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
          {cards.map((card, i) => (
            <li
              key={card.key}
              className="w-full shrink-0 lg:w-[calc(50%-5px)] xl:w-full"
              aria-hidden={i < active || i >= active + perView ? true : undefined}
              data-reveal
              style={revealDelay(i * 100)}
            >
              {card.node}
            </li>
          ))}
        </ul>
      </div>
      {/* 20 below the cards on phones, 40 (the section's heading gap) from md */}
      <CarouselNav
        count={positions}
        active={active}
        onGo={go}
        label="Teammitglied"
        controlsId="team-cards"
        className="-mt-5 md:mt-0 xl:hidden"
      />
    </>
  );
}
