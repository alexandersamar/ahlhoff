"use client";

import Image from "next/image";
import { revealDelay } from "@/lib/reveal";
import { useLocale } from "@/lib/use-locale";

/**
 * Prev / dots / next controls in the Spezialgebiete slider look, for a stateful slider (Leistungen cards on phones).
 * `onGo(index, direction)` — the arrows wrap around and pass their direction.
 */
export default function CarouselNav({
  count,
  active,
  onGo,
  label,
  controlsId,
  className = "",
}: {
  count: number;
  active: number;
  onGo: (index: number, dir?: 1 | -1) => void;
  label: string;
  controlsId: string;
  className?: string;
}) {
  const en = useLocale() === "en";
  const arrow = (dir: "prev" | "next") => (
    <span className="flex" data-reveal="fade" style={revealDelay(200)}>
      <button
        type="button"
        onClick={() => (dir === "prev" ? onGo(active - 1, -1) : onGo(active + 1, 1))}
        aria-label={en ? `${dir === "prev" ? "Previous" : "Next"} ${label}` : dir === "prev" ? `Vorherige ${label}` : `Nächste ${label}`}
        aria-controls={controlsId}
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
            onClick={() => onGo(i)}
            aria-label={`${label} ${i + 1}`}
            aria-current={i === active ? "true" : undefined}
            aria-controls={controlsId}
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
