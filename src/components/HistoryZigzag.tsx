import Image from "next/image";
import Button from "@/components/Button";
import type { Milestone } from "@/components/AboutHistory";
import { revealDelay } from "@/lib/reveal";

/* the About block's glass card + stroke (About.tsx) */
const GLASS =
  "border bg-blue-light-new/5 bg-origin-border backdrop-blur-glass [border-image:linear-gradient(to_right,color-mix(in_srgb,var(--color-blue-light-new)_40%,transparent),color-mix(in_srgb,var(--color-blue-light-new)_0%,transparent)_50%,color-mix(in_srgb,var(--color-blue-light-new)_40%,transparent))_1]";

/**
 * Über uns history (client's pick: T3 of the Über uns test page): all milestones at once, cards alternating left / right of
 * a centre line with the homepage timeline's active dot on it; one column with no line below md. Card: round photo,
 * to its right year → (20) title 34/40 → (10) text.
 */
export default function HistoryZigzag({ items }: { items: Milestone[] }) {
  return (
    // the line ends at the last card; the CTA sits centred 40 below it
    <div className="flex flex-col items-center gap-10">
      <ol className="relative flex w-full flex-col gap-[30px] md:before:absolute md:before:top-0 md:before:bottom-0 md:before:left-1/2 md:before:w-px md:before:bg-blue-light-new/60">
        {items.map((m, i) => (
          <li key={m.year} className={`relative md:w-[calc(50%-40px)] ${i % 2 ? "md:ml-auto" : ""}`}>
            {/* active dot of the homepage timeline, on the centre line level with the card's top row */}
            <span
              aria-hidden
              className={`absolute top-[29px] grid size-[30px] place-items-center rounded-full bg-blue-light-new/20 backdrop-blur-glass max-md:hidden ${i % 2 ? "-left-[55px]" : "-right-[55px]"}`}
            >
              <span className="size-5 rounded-full bg-blue-light-new" />
            </span>
            {/* reveal on the blurred card itself (a fading ancestor would delay its backdrop blur) */}
            {/* round photo; to its right the year, 20 below it the title (34/40) with the text 10 under it */}
            <div className={`${GLASS} flex items-start gap-5 p-[29px]`} data-reveal={i % 2 ? "right" : "left"} style={revealDelay(100)}>
              <span className="relative block size-[120px] shrink-0 overflow-hidden rounded-full border border-blue-light-new">
                <Image src={m.image} alt="" fill sizes="120px" className="object-cover" />
              </span>
              <div className="flex min-w-0 flex-col gap-5">
                <span className="text-[40px] leading-[40px] font-bold tracking-[-0.05em] text-blue-light-new 2xl:text-[50px] 2xl:leading-[50px]">{m.year}</span>
                <div className="flex flex-col gap-[10px]">
                  <h3 className="font-display text-[34px] leading-[40px] font-semibold tracking-[-0.05em] text-white uppercase">{m.label}</h3>
                  <p className="text-lead font-light tracking-[-0.03em] text-white/60 max-lg:text-[16px] max-lg:leading-[24px]">{m.text}</p>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ol>
      <div data-reveal>
        <Button href="#kontakt">Erstgespräch vereinbaren</Button>
    </div>
    </div>
  );
}
