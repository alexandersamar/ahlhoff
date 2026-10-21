import Image from "next/image";
import type { ReactNode } from "react";
import { revealDelay } from "@/lib/reveal";
import { CARD } from "@/lib/styles";

/**
 * Photo + quote card of the homepage "Kooperationsschritte" (Figma "box" 9403:6539): photo with the cut bottom-left
 * corner over a blue accent plate, blue card with the quote icon, quote, line, name and role. 10 between them.
 * Defaults = the homepage content; the Kontakt page passes its own photo / texts (+ an optional eyebrow label).
 */
export default function QuoteBox({
  photo = "/images/process/karsten-ahlhoff.jpg",
  alt = "Karsten Ahlhoff im Büro der Kanzlei",
  label,
  quote = (
    <>
      Unsere Mission war von Anfang an klar: Mandanten nicht nur rechtlich zu beraten, sondern als
      strategischer Partner an ihrer Seite zu stehen — persönlich, digital und zukunftsorientiert.
    </>
  ),
  name = "Karsten Ahlhoff",
  role = "Geschäftsführer & Steuerberater",
  tone = "blue",
  className = "",
}: {
  photo?: string;
  alt?: string;
  /** eyebrow above the quote ("— LABEL"), white/60 like the role in this card */
  label?: string;
  quote?: ReactNode;
  name?: string;
  role?: string;
  /** "blue": the homepage card; "white": the homepage card surface (CARD) with dark text, blue icon and label */
  tone?: "blue" | "white";
  className?: string;
} = {}) {
  const white = tone === "white";
  return (
    <div className={`flex flex-col gap-[10px] ${className}`}>
      {/* Photo with the cut bottom-left corner revealing a blue accent plate (Figma 680×405) */}
      <div className="relative aspect-[680/405] w-full lg:aspect-auto lg:min-h-[calc(var(--s)*340px)] lg:flex-1" data-reveal="right" style={revealDelay(150)}>
        <div className="absolute inset-y-[20px] left-[2.94%] w-[94.12%] bg-blue lg:inset-y-[calc(var(--s)*20px)]" />
        <div
          className="absolute inset-0 [clip-path:polygon(0_0,100%_0,100%_100%,min(120px,18%)_100%,0_calc(100%-min(120px,30%)))] lg:[clip-path:polygon(0_0,100%_0,100%_100%,min(calc(var(--s)*120px),18%)_100%,0_calc(100%-min(calc(var(--s)*120px),30%)))]"
          data-reveal="curtain"
        >
          <Image
            src={photo}
            alt={alt}
            fill
            sizes="(min-width: 1024px) 680px, 100vw"
            className="object-cover"
          />
        </div>
      </div>

      <figure className={`flex flex-col gap-[30px] p-[30px] sm:flex-row ${white ? CARD : "bg-blue backdrop-blur-glass"}`} data-reveal="right" style={revealDelay(250)}>
        {white ? (
          // the white Figma icon as a mask, painted blue
          <span aria-hidden className="h-10 w-[54px] shrink-0 self-start bg-blue [mask:url(/images/process/icon-quote.svg)_center/contain_no-repeat]" />
        ) : (
          <Image src="/images/process/icon-quote.svg" alt="" width={54} height={40} className="h-10 w-[54px] shrink-0 self-start" />
        )}
        <div className="flex min-w-0 flex-1 flex-col gap-5">
          {label && (
            <p className={`flex items-center gap-[10px] text-label font-bold uppercase ${white ? "text-blue" : "text-white/60"}`}>
              <span aria-hidden className="h-px w-5 bg-current" />
              {label}
            </p>
          )}
          <blockquote className={`text-[18px] leading-[28px] font-light italic xl:text-[20px] 2xl:text-[22px] 2xl:leading-[32px] ${white ? "text-dark" : "text-white"}`}>
            <p>{quote}</p>
          </blockquote>
          <div aria-hidden className={`h-px w-full ${white ? "bg-dark/10" : "bg-white/10"}`} />
          <figcaption className="flex flex-col gap-1">
            <span className={`text-[18px] leading-[26px] font-bold 2xl:text-[20px] ${white ? "text-dark" : "text-white"}`}>{name}</span>
            <span className={`text-[13px] leading-[18px] ${white ? "text-dark/60" : "text-white/60"}`}>{role}</span>
          </figcaption>
        </div>
      </figure>
    </div>
  );
}
