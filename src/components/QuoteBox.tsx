import Image from "next/image";
import type { ReactNode } from "react";
import { revealDelay } from "@/lib/reveal";
import type { Locale } from "@/lib/i18n";

/**
 * Photo + quote card of the homepage "Kooperationsschritte" (Figma "box" 9403:6539): photo with the cut bottom-left
 * corner over a blue accent plate, blue card with the quote icon, quote, line, name and role. 10 between them.
 * Defaults = the homepage content.
 */
export default function QuoteBox({
  photo = "/images/process/karsten-ahlhoff.jpg",
  alt = "Karsten Ahlhoff im Büro der Kanzlei",
  quote,
  name = "Karsten Ahlhoff",
  role = "Geschäftsführer & Steuerberater",
  photoClassName = "",
  withQuote = true,
  className = "",
  locale = "de",
}: {
  photo?: string;
  alt?: string;
  quote?: ReactNode;
  name?: string;
  role?: string;
  /** extra classes on the photo, e.g. an object-position for a different crop */
  photoClassName?: string;
  /** false: the photo only, without the blue quote card (Kontakt page — the contact person card already quotes him) */
  withQuote?: boolean;
  className?: string;
  /** English defaults (homepage content) when no own quote / role is passed */
  locale?: Locale;
} = {}) {
  quote ??=
    locale === "en" ? (
      <>Our mission was clear from the start: not only to advise clients on legal matters, but to stand by their side as a strategic partner — personal, digital and forward-looking.</>
    ) : (
      <>
        Unsere Mission war von Anfang an klar: Mandanten nicht nur rechtlich zu beraten, sondern als
        strategischer Partner an ihrer Seite zu stehen — persönlich, digital und zukunftsorientiert.
      </>
    );
  if (locale === "en") {
    if (alt === "Karsten Ahlhoff im Büro der Kanzlei") alt = "Karsten Ahlhoff in the firm’s office";
    if (role === "Geschäftsführer & Steuerberater") role = "Managing Director & Tax Adviser";
  }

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
            className={`object-cover ${photoClassName}`}
          />
        </div>
      </div>

      {withQuote && (
        <figure className="flex flex-col gap-[30px] bg-blue p-[30px] backdrop-blur-glass sm:flex-row" data-reveal="right" style={revealDelay(250)}>
          <Image src="/images/process/icon-quote.svg" alt="" width={54} height={40} className="h-10 w-[54px] shrink-0 self-start" />
          <div className="flex min-w-0 flex-1 flex-col gap-5">
            <blockquote className="text-[18px] leading-[28px] font-light text-white italic xl:text-[20px] 2xl:text-[22px] 2xl:leading-[32px]">
              <p>{quote}</p>
            </blockquote>
            <div aria-hidden className="h-px w-full bg-white/10" />
            <figcaption className="flex flex-col gap-1">
              <span className="text-[18px] leading-[26px] font-bold text-white 2xl:text-[20px]">{name}</span>
              <span className="text-[13px] leading-[18px] text-white/60">{role}</span>
            </figcaption>
          </div>
        </figure>
      )}
    </div>
  );
}
