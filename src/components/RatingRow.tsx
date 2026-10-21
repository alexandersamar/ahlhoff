import Image from "next/image";
import { RATING } from "@/lib/firm";
import { revealDelay } from "@/lib/reveal";

/**
 * "★★★★★ 5.0/5 Bewertung unserer Mandanten" in one row (Kontakt, under the intro). Sizes from the homepage hero rating
 * item: the star export (85×15) and the rating on the info-bar title scale (24/30, 18/22 below 1180); weight 400, text
 * 14/20; everything on one baseline (the stars sit on it).
 */
/** `delay`: reveal delay in ms (enters with the title block: eyebrow 0, title 100, intro 200, rating 300). */
export default function RatingRow({ className = "", delay = 300 }: { className?: string; delay?: number }) {
  return (
    <p className={`flex flex-wrap items-baseline justify-center gap-x-[10px] gap-y-1 ${className}`} data-reveal style={revealDelay(delay)}>
      <Image src="/images/hero/stars.svg" alt="" width={85} height={15} />
      <span className="text-[max(18px,round(calc(var(--ts)*24px),1px))] leading-[max(22px,round(calc(var(--ts)*30px),2px))] tracking-[-0.05em] text-dark">
        {RATING}
      </span>
      <span className="text-[14px] leading-5 text-dark/60">Bewertung unserer Mandanten</span>
    </p>
  );
}
