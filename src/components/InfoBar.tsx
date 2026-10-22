import Image from "next/image";
import type { CSSProperties } from "react";
import { RATING } from "@/lib/firm";

export type InfoItem = {
  title: string;
  text: string;
  icon: string;
  rating?: boolean;
  /** optical size correction for icons that look too big / small next to the others (visual only, layout keeps 30px) */
  iconScale?: number;
};

/** The homepage hero's four facts (Figma hero info bar). */
export const HERO_INFO: InfoItem[] = [
  { title: "Standort Berlin", text: "Bundesweit für Sie da", icon: "/images/hero/icon-location.svg" },
  { title: "Holding & Optimierung", text: "Strukturen gezielt gestalten", icon: "/images/hero/icon-layers.svg" },
  { title: "Persönliche Beratung", text: "Direkt auf Augenhöhe", icon: "/images/hero/icon-user.svg" },
  { title: RATING, text: "5 von 5 Sternen", icon: "/images/hero/icon-star.svg", rating: true },
];

function InfoIcon({ item }: { item: InfoItem }) {
  if (item.rating) {
    // Star asset is exported upside-down in Figma and flipped there (rotate 180 + flip X)
    return (
      <span className="relative grid size-[30px] shrink-0 place-items-center overflow-clip lg:max-xl:size-6">
        <Image src={item.icon} alt="" width={29.7422} height={28.5446} className="-scale-y-100 lg:max-xl:h-[22.84px] lg:max-xl:w-[23.79px]" />
      </span>
    );
  }
  return (
    <Image
      src={item.icon}
      alt=""
      width={30}
      height={30}
      className="shrink-0 lg:max-xl:size-6" // 24px on the 960 step
      style={item.iconScale ? { scale: item.iconScale } : undefined}
    />
  );
}

/**
 * Blue glass bar with four facts (homepage hero; also under the sub-page heroes). 1 column on phones, 2×2 from sm,
 * one row from lg, 1px white lines between the items. `className` places it (margins, grid row).
 */
export default function InfoBar({
  items = HERO_INFO,
  className = "",
  style,
}: {
  items?: InfoItem[];
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <ul
      className={`relative z-10 grid grid-cols-1 overflow-clip border border-white/20 bg-blue/80 backdrop-blur-glass sm:grid-cols-2 lg:flex ${className}`}
      data-reveal
      style={style}
    >
      {items.map((item, i) => (
        <li
          key={item.icon}
          className={`flex flex-1 items-start gap-[10px] border-white/10 px-[30px] py-5 lg:px-[calc(var(--s)*30px)] ${
            // 1 column: line above every item but the first; 2×2: above the second row ("sm:border-t-0" and
            // "sm:border-t" on one element would conflict, so each item gets exactly one of them)
            i === 1 ? "border-t sm:border-t-0" : i > 1 ? "border-t" : ""
          } ${i % 2 === 0 ? "sm:border-r" : ""} lg:border-t-0 lg:border-r ${i === items.length - 1 ? "lg:border-r-0" : ""}`}
        >
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <p className="text-[max(18px,round(calc(var(--ts)*24px),1px))] leading-[max(22px,round(calc(var(--ts)*30px),2px))] font-light tracking-[-0.05em] text-white">
              {item.title}
            </p>
            {item.rating ? (
              // Figma sets "★★★★★" as text in a glyph Hanken Grotesk doesn't have, so browsers would fall back to
              // a different font — the outlined Figma export is used instead, at its offset in the 87×20 text box.
              <p className="h-5" role="img" aria-label="5 von 5 Sternen">
                <Image src="/images/hero/stars.svg" alt="" width={85} height={15} className="relative top-[1.33px] left-[0.92px]" />
              </p>
            ) : (
              <p className="font-light text-white/60">{item.text}</p>
            )}
          </div>
          <InfoIcon item={item} />
        </li>
      ))}
    </ul>
  );
}
