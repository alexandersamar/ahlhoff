"use client";

import { useEffect, useState } from "react";

/** Strength = how much slower the layer moves than the page (0.2 = 20 % of the scroll distance). Desktop only. */
// client: the framed photo and the cut-out move together (same speed), as one picture
const VARIANTS = [
  { name: "Leicht", office: 0.1, team: 0.1 },
  { name: "Mittel", office: 0.2, team: 0.2 },
  { name: "Stark", office: 0.3, team: 0.3 },
];

export default function ParallaxDemo() {
  const [v, setV] = useState(0);

  useEffect(() => {
    const layers = (part: string) =>
      [...document.querySelectorAll<HTMLImageElement>(`main section img[src*="hero%2F${part}"], main section img[src*="hero/${part}"]`)]
        .map((img) => img.parentElement)
        .filter((el): el is HTMLElement => !!el);
    const office = layers("office");
    const team = layers("team");
    let raf = 0;
    const apply = () => {
      raf = 0;
      const desktop = matchMedia("(min-width: 1024px)").matches;
      const y = Math.min(window.scrollY, 1200);
      office.forEach((el) => (el.style.transform = desktop ? `translate3d(0, ${y * VARIANTS[v].office}px, 0)` : ""));
      team.forEach((el) => (el.style.transform = desktop ? `translate3d(0, ${y * VARIANTS[v].team}px, 0)` : ""));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    apply();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [v]);

  return (
    <div className="fixed right-5 bottom-5 z-[60] flex flex-col gap-2 bg-white p-4 shadow-3">
      <p className="text-[13px] leading-[18px] font-bold">Parallax (nur Desktop)</p>
      <div className="flex gap-2">
        {VARIANTS.map((x, i) => (
          <button
            key={x.name}
            type="button"
            onClick={() => setV(i)}
            className={`rounded-pill border px-4 py-2 text-[14px] ${i === v ? "border-blue bg-blue text-white" : "border-blue/30 text-blue"}`}
          >
            {i + 1}. {x.name}
          </button>
        ))}
      </div>
      <p className="text-[12px] leading-[16px] text-dark/60">
        Foto + Team zusammen {Math.round(VARIANTS[v].office * 100)} % langsamer als die Seite
      </p>
    </div>
  );
}
