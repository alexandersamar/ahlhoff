"use client";

import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import CarouselNav from "@/components/CarouselNav";
import { revealDelay } from "@/lib/reveal";
import { useLocale } from "@/lib/use-locale";
import { SLIDE_MOTION_MOBILE, SLIDE_POS_MOBILE, slideState } from "@/components/SlideMotion";

/** `className`: extra classes on the list item from md (e.g. `md:max-xl:hidden`) — phones always keep the slide */
export type ServiceTile = { key: string; photo: boolean; delay: number; node: ReactNode; className?: string };

/**
 * Leistungen tiles. From md: the 2 / 3 column grid (photos from lg). Phones: the service cards are a slider with the
 * Spezialgebiete motion — all cards share one grid cell (so it is as tall as the tallest card), the active one drives in
 * from the side of travel and its content rises in; swipe or use the controls below.
 * Also used for other card rows that become a phone slider (service pages: other services, related articles) —
 * `id` / `label` for the controls, `gridClassName` for the md+ grid.
 */
export default function ServicesCards({
  tiles,
  id = "leistungen-cards",
  label,
  gridClassName = "md:grid-cols-2 lg:grid-cols-3",
}: {
  tiles: ServiceTile[];
  id?: string;
  label?: string;
  gridClassName?: string;
}) {
  const locale = useLocale();
  const navLabel = label ?? (locale === "en" ? "service" : "Leistung");
  const serviceIdx = tiles.flatMap((t, i) => (t.photo ? [] : [i]));
  const count = serviceIdx.length;
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [dir, setDir] = useState<1 | -1>(1);
  const touchX = useRef<number | null>(null);

  const go = (i: number, direction?: 1 | -1) => {
    const next = (i + count) % count;
    if (next === active) return;
    setDir(direction ?? (i > active ? 1 : -1));
    setPrev(active);
    setActive(next);
  };

  return (
    <>
      <ul
        id={id}
        aria-roledescription="Karussell"
        className={`grid max-md:-mx-5 max-md:overflow-x-clip max-md:px-5 md:gap-[10px] ${gridClassName}`}
        style={{ "--dir": dir } as CSSProperties}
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
        {tiles.map((tile, i) => {
          if (tile.photo)
            return (
              // photos only from lg
              <li key={tile.key} className="max-lg:hidden" data-reveal="fade" style={revealDelay(tile.delay)}>
                {tile.node}
              </li>
            );
          const state = slideState(serviceIdx.indexOf(i), active, prev);
          return (
            <li key={tile.key} data-state={state} className={`${SLIDE_MOTION_MOBILE} ${SLIDE_POS_MOBILE[state]} ${tile.className ?? ""}`}>
              {tile.node}
            </li>
          );
        })}
      </ul>
      {/* 20 below the cards (the column gap is 40) */}
      <CarouselNav
        count={count}
        active={active}
        onGo={go}
        label={navLabel}
        controlsId={id}
        className="-mt-5 md:hidden"
      />
    </>
  );
}
