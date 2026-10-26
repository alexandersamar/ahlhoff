import Image from "next/image";
import type { CSSProperties } from "react";

export type InfoItem = {
  title: string;
  text: string;
  icon: string;
};

/**
 * The homepage hero's four facts (Figma hero info bar; v3.1 texts: "Digitale Kanzlei" instead of "Holding & Optimierung",
 * "Seit 1981" instead of the Google rating — sub-line ours; icons from the client).
 */
export const HERO_INFO: InfoItem[] = [
  { title: "Standort Berlin", text: "Bundesweit für Sie da", icon: "/images/hero/icon-location.svg" },
  { title: "Digitale Kanzlei", text: "Belege online, optimierte Prozesse", icon: "/images/hero/icon-upload.svg" },
  { title: "Persönliche Beratung", text: "Direkt auf Augenhöhe", icon: "/images/hero/icon-consult.svg" },
  { title: "Seit 1981", text: "Über 40 Jahre Erfahrung", icon: "/images/hero/icon-medal.svg" },
];

export const HERO_INFO_EN: InfoItem[] = [
  { title: "Based in Berlin", text: "Serving clients across Germany", icon: "/images/hero/icon-location.svg" },
  { title: "Digital firm", text: "Documents online, streamlined processes", icon: "/images/hero/icon-upload.svg" },
  { title: "Personal advice", text: "On equal footing", icon: "/images/hero/icon-consult.svg" },
  { title: "Since 1981", text: "Over 40 years of experience", icon: "/images/hero/icon-medal.svg" },
];

function InfoIcon({ item }: { item: InfoItem }) {
  return <Image src={item.icon} alt="" width={30} height={30} className="shrink-0 lg:max-xl:size-6" />; // 24px on the 960 step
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
            <p className="font-light text-white/60">{item.text}</p>
          </div>
          <InfoIcon item={item} />
        </li>
      ))}
    </ul>
  );
}
