"use client";

import { useEffect } from "react";

const DURATION = 700;
// the section starts this far under the header's bottom edge (its top padding is mostly empty)
const OFFSET = 10;
// jQuery "swing", as on alexandersamar.com
const swing = (p: number) => 0.5 - Math.cos(p * Math.PI) / 2;

/**
 * In-page anchor links (`#kontakt`, `#leistungen`, …) like alexandersamar.com: a 700ms scroll that stops with the block's
 * top exactly at the bottom edge of the fixed header (the header ends where the section starts), without touching the
 * URL — so clicking the same link again scrolls again (a same-hash navigation would be a no-op). Wheel / touch / keys cancel it; reduced motion jumps.
 */
export default function AnchorScroll() {
  useEffect(() => {
    let frame = 0;
    const stop = () => cancelAnimationFrame(frame);

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element).closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link || link.target === "_blank") return;
      const url = new URL(link.href, location.href);
      if (!url.hash || url.pathname !== location.pathname || url.search !== location.search) return;
      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!target) return;

      e.preventDefault(); // capture phase: also stops next/link's own navigation
      stop();
      const from = window.scrollY;
      // re-measured every frame: the header shrinks to its compact height (110 → 80) once the page is scrolled
      const header = document.querySelector("header");
      // headings (TOC targets) set --anchor-gap: they stop that far BELOW the header instead of OFFSET under it
      const gap = parseFloat(getComputedStyle(target).getPropertyValue("--anchor-gap"));
      const shift = Number.isNaN(gap) ? OFFSET : -gap;
      const destination = () =>
        Math.min(
          target.getBoundingClientRect().top + window.scrollY - (header?.getBoundingClientRect().height ?? 0) + shift,
          document.documentElement.scrollHeight - innerHeight,
        );
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        window.scrollTo({ top: destination(), behavior: "instant" });
        return;
      }
      const start = performance.now();
      const step = (now: number) => {
        const p = Math.min((now - start) / DURATION, 1);
        window.scrollTo({ top: from + (destination() - from) * swing(p), behavior: "instant" });
        if (p < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    };

    document.addEventListener("click", onClick, true);
    for (const ev of ["wheel", "touchstart", "keydown"]) window.addEventListener(ev, stop, { passive: true });
    return () => {
      stop();
      document.removeEventListener("click", onClick, true);
      for (const ev of ["wheel", "touchstart", "keydown"]) window.removeEventListener(ev, stop);
    };
  }, []);

  return null;
}
