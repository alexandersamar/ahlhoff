"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { revealDelay } from "@/lib/reveal";

/**
 * Prev / dots / next controls for a CSS scroll-snap track (Leistungen cards on phones) — the same look as the
 * Spezialgebiete slider. The track keeps native swiping; the controls scroll it and follow its position.
 * Hidden items (display: none) are skipped.
 */
export default function CarouselNav({ trackId, label, className = "" }: { trackId: string; label: string; className?: string }) {
  const [count, setCount] = useState(0);
  const [active, setActive] = useState(0);

  const items = useCallback(() => {
    const track = document.getElementById(trackId);
    return track ? ([...track.children] as HTMLElement[]).filter((el) => el.offsetWidth > 0) : [];
  }, [trackId]);

  useEffect(() => {
    const track = document.getElementById(trackId);
    if (!track) return;
    const sync = () => {
      const list = items();
      setCount(list.length);
      if (!list.length) return;
      const step = list.length > 1 ? list[1].offsetLeft - list[0].offsetLeft : track.clientWidth;
      setActive(Math.min(list.length - 1, Math.max(0, Math.round(track.scrollLeft / step))));
    };
    sync();
    track.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      track.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [trackId, items]);

  const go = (i: number) => {
    const track = document.getElementById(trackId);
    const list = items();
    if (!track || !list.length) return;
    const next = (i + list.length) % list.length;
    track.scrollTo({ left: list[next].offsetLeft - list[0].offsetLeft, behavior: "smooth" });
  };

  if (count < 2) return null;

  const arrow = (dir: "prev" | "next") => (
    <span className="flex" data-reveal="fade" style={revealDelay(200)}>
      <button
        type="button"
        onClick={() => go(active + (dir === "prev" ? -1 : 1))}
        aria-label={dir === "prev" ? `Vorherige ${label}` : `Nächste ${label}`}
        aria-controls={trackId}
        className="flex h-[44px] w-[64px] items-center justify-center rounded-pill bg-blue shadow-button-inset transition-[background-color,box-shadow] hover:bg-red-dark hover:shadow-button-inset-hover"
      >
        <Image src={`/images/specializations/arrow-${dir}.svg`} alt="" width={15.8107} height={14.3536} />
      </button>
    </span>
  );

  return (
    <div className={`flex items-center justify-center gap-6 ${className}`}>
      {arrow("prev")}
      <div className="flex items-center gap-[10px]">
        {Array.from({ length: count }, (_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => go(i)}
            aria-label={`${label} ${i + 1}`}
            aria-current={i === active ? "true" : undefined}
            aria-controls={trackId}
            className="group py-3"
            data-reveal="pop"
            style={revealDelay(200)}
          >
            <span
              className={`block h-2 rounded-[8px] transition-all duration-300 ${
                i === active ? "w-6 bg-red" : "w-2 bg-dark/10 backdrop-blur-glass group-hover:bg-dark/30"
              }`}
            />
          </button>
        ))}
      </div>
      {arrow("next")}
    </div>
  );
}
