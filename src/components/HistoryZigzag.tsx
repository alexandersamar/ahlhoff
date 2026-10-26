import Image from "next/image";
import Button from "@/components/Button";
import type { Milestone } from "@/components/AboutHistory";
import type { Locale } from "@/lib/i18n";
import { revealDelay } from "@/lib/reveal";

/* the About block's glass card + stroke (About.tsx) */
const GLASS =
  "border bg-blue-light-new/5 bg-origin-border backdrop-blur-glass [border-image:linear-gradient(to_right,color-mix(in_srgb,var(--color-blue-light-new)_40%,transparent),color-mix(in_srgb,var(--color-blue-light-new)_0%,transparent)_50%,color-mix(in_srgb,var(--color-blue-light-new)_40%,transparent))_1]";

/**
 * Über uns history (client's pick: T3 of the Über uns test page): all milestones at once, cards alternating left / right of
 * a centre line with the homepage timeline's active dot on it; one column with no line below md. Card (K2): round photo 80 +
 * year, then title (the homepage timeline size: 28 → 32 → 40) → (10) text on the full width.
 */
export default function HistoryZigzag({ items, locale = "de" }: { items: Milestone[]; locale?: Locale }) {
  return (
    // the line ends at the last card; the CTA sits centred 40 below it
    <div className="flex flex-col items-center gap-10">
      {/* denser (client's pick): from md a two-column grid — every card spans 4 rows and starts 3 rows below the previous
          one, so each card starts about ¾ down its neighbour (half the step of the plain list) */}
      <ol className="relative flex w-full flex-col gap-[10px] md:grid md:grid-cols-2 md:gap-x-20 md:gap-y-[10px] md:before:absolute md:before:top-0 md:before:bottom-0 md:before:left-1/2 md:before:w-px md:before:bg-blue-light-new/60">
        {items.map((m, i) => (
          <li
            key={m.year}
            className={`relative md:row-span-4 ${i % 2 ? "md:col-start-2" : "md:col-start-1"}`}
            style={{ gridRowStart: i * 3 + 1 }}
          >
            {/* active dot of the homepage timeline, on the centre line level with the card's top row */}
            <span
              aria-hidden
              className={`absolute top-[29px] grid size-[30px] place-items-center rounded-full bg-blue-light-new/20 backdrop-blur-glass max-md:hidden ${i % 2 ? "-left-[55px]" : "-right-[55px]"}`}
            >
              <span className="size-5 rounded-full bg-blue-light-new" />
            </span>
            {/* reveal on the blurred card itself (a fading ancestor would delay its backdrop blur) */}
            {/* client's pick (K2): round photo 80 with the year beside it; title (homepage timeline size) and text below on the full card width */}
            <div className={`${GLASS} flex flex-col gap-5 p-[29px]`} data-reveal={i % 2 ? "right" : "left"} style={revealDelay(100)}>
              <div className="flex items-center gap-5">
                <span className="relative block size-20 shrink-0 overflow-hidden rounded-full border border-blue-light-new">
                  <Image src={m.image} alt="" fill sizes="80px" className="object-cover" />
                </span>
                <span className="text-[50px] leading-[50px] font-bold tracking-[-0.05em] text-blue-light-new">{m.year}</span>
              </div>
              <div className="flex flex-col gap-[10px]">
                <h3 className="font-display text-milestone font-semibold text-white uppercase xl:max-2xl:text-[32px] xl:max-2xl:leading-[32px]">{m.label}</h3>
                <p className="text-lead font-light tracking-[-0.03em] text-white/60 max-lg:text-[16px] max-lg:leading-[24px]">{m.text}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>
      <div data-reveal>
        <Button href="#kontakt">{locale === "en" ? "Book a consultation" : "Erstgespräch vereinbaren"}</Button>
      </div>
    </div>
  );
}
