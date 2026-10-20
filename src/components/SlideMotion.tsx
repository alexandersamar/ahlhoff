import type { CSSProperties, ReactNode } from "react";

/**
 * Shared slide transition (onyx "drive"), used by the Specializations slider and the About timeline.
 * Slides stack in one grid cell; the container sets `--dir` (1 = next, -1 = prev). The outgoing slide fades and
 * drives 64px away, the incoming one drives in from the side of travel; its content then rises in one after another.
 * Each slide needs `group/slide` + `data-state={state}`.
 */
export type SlideState = "active" | "leaving" | "waiting";

export const slideState = (i: number, active: number, prev: number | null): SlideState =>
  i === active ? "active" : i === prev ? "leaving" : "waiting";

export const SLIDE_POS: Record<SlideState, string> = {
  active: "visible translate-x-0 opacity-100",
  leaving: "invisible translate-x-[calc(var(--dir)*-64px)] opacity-0",
  waiting: "invisible translate-x-[calc(var(--dir)*64px)] opacity-0",
};

/** Same states without the sideways drive — the slide only fades; its content still rises in (photos, timeline). */
export const SLIDE_FADE: Record<SlideState, string> = {
  active: "visible opacity-100",
  leaving: "invisible opacity-0",
  waiting: "invisible opacity-0",
};

/** Classes for a slide wrapper (add layout classes yourself). */
export const SLIDE_MOTION =
  "group/slide col-start-1 row-start-1 transition-[opacity,translate,visibility] duration-[700ms,1000ms,1000ms] ease-out-soft motion-reduce:transition-none";

/** Staggered child: index `i` → delay 150ms + i × 110ms, only while its slide is active (28px rise, lux easing). */
export function Rise({ i, className = "", children }: { i: number; className?: string; children: ReactNode }) {
  return (
    <div
      className={`translate-y-7 opacity-0 transition-[opacity,translate] duration-[600ms,900ms] ease-out-soft group-data-[state=active]/slide:translate-y-0 group-data-[state=active]/slide:opacity-100 group-data-[state=active]/slide:[transition-delay:calc(150ms+var(--i)*110ms)] motion-reduce:transition-none ${className}`}
      style={{ "--i": i } as CSSProperties}
    >
      {children}
    </div>
  );
}

/*
 * Phone-only variant (Leistungen cards: a slider below md, a grid from md). Same states and timings, every class
 * behind `max-md:` — spelled out literally so Tailwind generates them.
 */
export const SLIDE_POS_MOBILE: Record<SlideState, string> = {
  active: "max-md:visible max-md:translate-x-0 max-md:opacity-100",
  leaving: "max-md:invisible max-md:translate-x-[calc(var(--dir)*-64px)] max-md:opacity-0",
  waiting: "max-md:invisible max-md:translate-x-[calc(var(--dir)*64px)] max-md:opacity-0",
};

export const SLIDE_MOTION_MOBILE =
  "group/slide max-md:col-start-1 max-md:row-start-1 max-md:transition-[opacity,translate,visibility] max-md:duration-[700ms,1000ms,1000ms] max-md:ease-out-soft motion-reduce:transition-none";

/** Rise, but only below md (inert inside the desktop grid, where cards carry no slide state). */
export function RiseMobile({ i, className = "", children }: { i: number; className?: string; children: ReactNode }) {
  return (
    <div
      className={`max-md:translate-y-7 max-md:opacity-0 max-md:transition-[opacity,translate] max-md:duration-[600ms,900ms] max-md:ease-out-soft max-md:group-data-[state=active]/slide:translate-y-0 max-md:group-data-[state=active]/slide:opacity-100 max-md:group-data-[state=active]/slide:[transition-delay:calc(150ms+var(--i)*110ms)] motion-reduce:transition-none ${className}`}
      style={{ "--i": i } as CSSProperties}
    >
      {children}
    </div>
  );
}

/* Below-lg variant (Team: one card per view on 660 and phones, a strip from lg). */
export const SLIDE_POS_BELOW_LG: Record<SlideState, string> = {
  active: "max-lg:visible max-lg:translate-x-0 max-lg:opacity-100",
  leaving: "max-lg:invisible max-lg:translate-x-[calc(var(--dir)*-64px)] max-lg:opacity-0",
  waiting: "max-lg:invisible max-lg:translate-x-[calc(var(--dir)*64px)] max-lg:opacity-0",
};

export const SLIDE_MOTION_BELOW_LG =
  "group/slide max-lg:col-start-1 max-lg:row-start-1 max-lg:transition-[opacity,translate,visibility] max-lg:duration-[700ms,1000ms,1000ms] max-lg:ease-out-soft motion-reduce:transition-none";

export function RiseBelowLg({ i, className = "", children }: { i: number; className?: string; children: ReactNode }) {
  return (
    <div
      className={`max-lg:translate-y-7 max-lg:opacity-0 max-lg:transition-[opacity,translate] max-lg:duration-[600ms,900ms] max-lg:ease-out-soft max-lg:group-data-[state=active]/slide:translate-y-0 max-lg:group-data-[state=active]/slide:opacity-100 max-lg:group-data-[state=active]/slide:[transition-delay:calc(150ms+var(--i)*110ms)] motion-reduce:transition-none ${className}`}
      style={{ "--i": i } as CSSProperties}
    >
      {children}
    </div>
  );
}
