"use client";

import { useEffect } from "react";

const DURATION = 700;
// jQuery "swing", as on alexandersamar.com
const swing = (p: number) => 0.5 - Math.cos(p * Math.PI) / 2;

/**
 * In-page anchor links (`#kontakt`, `#leistungen`, …) like alexandersamar.com: a 700ms scroll that stops with the block's
 * top exactly at the top of the viewport, without touching the URL — so clicking the same link again scrolls again
 * (a same-hash navigation would be a no-op). Wheel / touch / keys cancel it; reduced motion jumps.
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
      const to = Math.min(target.getBoundingClientRect().top + from, document.documentElement.scrollHeight - innerHeight);
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        window.scrollTo({ top: to, behavior: "instant" });
        return;
      }
      const start = performance.now();
      const step = (now: number) => {
        const p = Math.min((now - start) / DURATION, 1);
        window.scrollTo({ top: from + (to - from) * swing(p), behavior: "instant" });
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
