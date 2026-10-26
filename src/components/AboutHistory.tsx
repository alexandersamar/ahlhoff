"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { Rise, SLIDE_MOTION, SLIDE_POS, slideState } from "@/components/SlideMotion";
import { revealDelay } from "@/lib/reveal";
import { useLocale } from "@/lib/use-locale";

export type Milestone = {
  year: string;
  label: string;
  text: string;
  image: string;
};

function NavButton({
  direction,
  disabled,
  onClick,
  controls,
}: {
  direction: "prev" | "next";
  disabled: boolean;
  onClick: () => void;
  controls: string;
}) {
  const en = useLocale() === "en";
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-controls={controls}
      aria-label={en ? (direction === "prev" ? "Previous milestone" : "Next milestone") : direction === "prev" ? "Vorheriger Meilenstein" : "Nächster Meilenstein"}
      className="grid h-11 w-16 cursor-pointer place-items-center rounded-pill bg-blue-light-new shadow-button-inset transition-[background-color,box-shadow,opacity] enabled:hover:bg-red-dark enabled:hover:shadow-button-inset-hover disabled:cursor-default disabled:opacity-40"
    >
      {/* arrow svg is 15.81×14.35 incl. stroke overflow, placed in a 14×14 slot as in Figma */}
      <span className="relative size-[14px]">
        <Image
          src={direction === "prev" ? "/images/about/arrow-left.svg" : "/images/about/arrow-right.svg"}
          alt=""
          width={15.8107}
          height={14.3536}
          className={`absolute top-0 max-w-none ${direction === "prev" ? "-left-[1.37px]" : "-left-[1.06px]"}`}
        />
      </span>
    </button>
  );
}

/**
 * Company timeline (Figma "history" in "about us"; the off-canvas frame `9403:6214` holds the
 * five active states). Implemented as an ARIA tabs widget: years are tabs, the card is the tabpanel,
 * prev/next buttons step through the milestones.
 */
export default function AboutHistory({ items }: { items: Milestone[] }) {
  const en = useLocale() === "en";
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [dir, setDir] = useState<1 | -1>(1);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const slidesRef = useRef<HTMLDivElement>(null);
  const [slidesHeight, setSlidesHeight] = useState<number>();

  // Phones: the card fits the active milestone (all milestones share one grid cell, which would keep the tallest
  // height); from md it keeps the tallest one so the row layout doesn't jump.
  useEffect(() => {
    const slide = slidesRef.current?.children[active];
    if (!(slide instanceof HTMLElement)) return;
    const mq = matchMedia("(width < 48rem)");
    const update = () => setSlidesHeight(mq.matches ? slide.offsetHeight : undefined);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(slide);
    mq.addEventListener("change", update);
    return () => {
      ro.disconnect();
      mq.removeEventListener("change", update);
    };
  }, [active]);
  const id = useId();
  const panelId = `${id}-panel`;
  const last = items.length - 1;

  const select = (i: number, focus = false) => {
    const next = Math.max(0, Math.min(last, i));
    if (next !== active) {
      setDir(next > active ? 1 : -1);
      setPrev(active);
      setActive(next);
    }
    if (focus) tabRefs.current[next]?.focus();
    // keep the active year centered in the horizontally scrollable timeline (mobile only)
    const tab = tabRefs.current[next];
    const scroller = scrollerRef.current;
    if (tab && scroller && scroller.scrollWidth > scroller.clientWidth) {
      scroller.scrollTo({ left: tab.offsetLeft - (scroller.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });
    }
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const map: Record<string, number> = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: last };
    if (e.key in map) {
      e.preventDefault();
      select(map[e.key], true);
    }
  };

  return (
    <div className="flex flex-col gap-8 lg:gap-[calc(var(--s)*40px)]">
      {/* Timeline (tabs) — scrolls horizontally on small screens */}
      <div ref={scrollerRef} className="-mx-5 overflow-x-auto px-5 [scrollbar-width:none] md:mx-0 md:px-0">
        <div
          role="tablist"
          aria-label={en ? "Milestones in the firm’s history" : "Meilensteine der Kanzleigeschichte"}
          onKeyDown={onKeyDown}
          className="relative flex min-w-[720px] gap-[10px] md:min-w-0"
        >
          {/* the line runs from the first dot's centre to the last one's (items share the width, 10px gaps) */}
          <span
            aria-hidden
            className="absolute top-[15px] h-px bg-blue-light-new"
            data-reveal="fade"
            style={{ ...revealDelay(100), insetInline: `calc((100% - ${(items.length - 1) * 10}px) / ${items.length * 2})` }}
          />
          {items.map((item, i) => {
            const selected = i === active;
            return (
              <button
                key={item.year}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`${id}-tab-${i}`}
                aria-selected={selected}
                aria-controls={panelId}
                tabIndex={selected ? 0 : -1}
                onClick={() => select(i)}
                className="group relative flex min-w-0 flex-1 cursor-pointer flex-col items-center gap-5 text-center lg:gap-[calc(var(--s)*20px)]"
              >
                {/* Figma dots (30×30 slot). Active: 30px circle blue-light-new 20% + background blur 30 (15px)
                    around a solid 20px core. Idle: 20px circle, 1px inside stroke, fill 1%, background blur 70 (35px). */}
                {/* dots "pop" in (scale only): an opacity fade here would make this slot a backdrop root and delay the dots' blur */}
                <span aria-hidden className="relative grid size-[30px] shrink-0 place-items-center" data-reveal="pop" style={revealDelay(150 + i * 80)}>
                  {selected ? (
                    <span className="grid size-[30px] place-items-center rounded-full bg-blue-light-new/20 backdrop-blur-glass">
                      <span className="size-5 rounded-full bg-blue-light-new" />
                    </span>
                  ) : (
                    <span className="size-5 rounded-full border border-blue-light-new bg-blue-light-new/[0.01] backdrop-blur-[35px]" />
                  )}
                </span>
                <span className="flex w-full flex-col gap-[10px]" data-reveal style={revealDelay(200 + i * 80)}>
                  <span
                    className={`text-[30px] leading-[30px] font-bold tracking-[-0.05em] transition-colors lg:text-[36px] lg:leading-[36px] xl:text-[42px] xl:leading-[42px] 2xl:text-[50px] 2xl:leading-[50px] ${
                      selected ? "text-blue-light-new" : "text-white/40 group-hover:text-white/70"
                    }`}
                  >
                    {item.year}
                  </span>
                  <span
                    className={`text-[14px] leading-[20px] hyphens-auto transition-colors lg:text-[16px] lg:leading-[24px] xl:text-[18px] xl:leading-[26px] ${
                      selected ? "text-white" : "text-white/40 group-hover:text-white/70"
                    }`}
                  >
                    {item.label}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active milestone */}
      <div
        id={panelId}
        role="tabpanel"
        data-reveal
        style={revealDelay(300)}
        aria-labelledby={`${id}-tab-${active}`}
        // swipe left / right on the card = next / previous milestone (like the other sliders)
        onTouchStart={(e) => {
          touchX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          touchX.current = null;
          if (Math.abs(dx) > 50) select(active + (dx < 0 ? 1 : -1));
        }}
        className="flex flex-col gap-[30px] overflow-clip border border-blue-light-new/40 bg-blue-light-new/10 p-[30px] backdrop-blur-glass max-md:items-center max-md:gap-5 max-md:text-center md:flex-row md:items-center xl:gap-10 xl:p-10"
      >
        {/* All milestones stack in one grid cell (card keeps the tallest height — no jumping). The outgoing milestone
            drives away, the new one (photo and text) drives in from the side of travel while its parts rise in one
            after another — same motion as the Specializations cards, without a curtain on the photo. */}
        <div
          ref={slidesRef}
          className="grid min-h-0 flex-1 transition-[height] duration-700 ease-out-soft max-md:w-full max-md:flex-none motion-reduce:transition-none"
          style={{ "--dir": dir, height: slidesHeight } as CSSProperties}
        >
          {items.map((item, i) => {
            const state = slideState(i, active, prev);
            return (
              <div
                key={item.year}
                data-state={state}
                aria-hidden={state !== "active"}
                inert={state !== "active"}
                className={`${SLIDE_MOTION} flex flex-col items-center gap-[30px] max-md:self-start md:flex-row xl:gap-10 ${SLIDE_POS[state]}`}
              >
                <Rise i={0} className="shrink-0">
                  <div className="relative size-[100px] overflow-hidden rounded-full border border-blue-light-new xl:size-[120px] 2xl:size-[140px]">
                    <div className="absolute inset-0 scale-110 transition-[scale] duration-[1600ms] ease-out-soft group-data-[state=active]/slide:scale-100 motion-reduce:transition-none">
                      <Image src={item.image} alt="" fill sizes="140px" className="object-cover" />
                    </div>
                  </div>
                </Rise>
                <div className="flex w-full min-w-0 flex-1 flex-col gap-[15px] md:w-auto">
                  <Rise i={1}>
                    <p className="text-label font-bold text-blue-light-new">
                      {String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                    </p>
                  </Rise>
                  <Rise i={2}>
                    <h4 className="font-display text-milestone font-semibold text-white uppercase xl:max-2xl:text-[32px] xl:max-2xl:leading-[32px]">
                      {item.year} — {item.label}
                    </h4>
                  </Rise>
                  <Rise i={3}>
                    <p className="text-lead font-light tracking-[-0.03em] text-white/60 max-lg:text-[16px] max-lg:leading-[24px]">{item.text}</p>
                  </Rise>
                </div>
              </div>
            );
          })}
        </div>
        {/* phones: photo, text and arrows stacked and centred; from md side by side */}
        <div className="flex shrink-0 gap-[10px] max-md:justify-center md:flex-col">
          <NavButton direction="prev" disabled={active === 0} onClick={() => select(active - 1)} controls={panelId} />
          <NavButton direction="next" disabled={active === last} onClick={() => select(active + 1)} controls={panelId} />
        </div>
      </div>
    </div>
  );
}
