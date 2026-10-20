"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Watches every `[data-reveal]` element and sets `data-revealed` once it enters
 * the viewport. Styles live in globals.css. Mounted once in the root layout;
 * re-scans on route change and when new nodes are added to the DOM.
 * Once the entrance has played (its delay + the longest reveal transition, 2.2s) the reveal attributes are removed, so
 * the element is back to its own styles: otherwise the reveal's `transition` / `transition-delay` would stay on it and
 * e.g. a hover colour change would wait for the element's reveal delay.
 */
const LONGEST_REVEAL_MS = 2300;
export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target;
          el.setAttribute("data-revealed", "");
          io.unobserve(el);
          const delay = parseFloat(getComputedStyle(el).getPropertyValue("--reveal-delay")) || 0;
          setTimeout(() => {
            el.removeAttribute("data-reveal");
            el.removeAttribute("data-revealed");
          }, delay + LONGEST_REVEAL_MS);
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.12 },
    );

    const scan = () => {
      document
        .querySelectorAll("[data-reveal]:not([data-revealed])")
        .forEach((el) => io.observe(el));
    };

    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      mo.disconnect();
      io.disconnect();
    };
  }, [pathname]);

  return null;
}
