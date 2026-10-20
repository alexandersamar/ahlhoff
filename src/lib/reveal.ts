import type { CSSProperties } from "react";

/** Inline style for staggering `[data-reveal]` elements: `style={revealDelay(150)}` */
export function revealDelay(ms: number): CSSProperties {
  return { "--reveal-delay": `${ms}ms` } as CSSProperties;
}
