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
 * Elements that come into view because the window is being RESIZED (the page reflows, nothing was scrolled) are shown
 * at once — the attributes are dropped without the entrance, so blocks don't seem to lag behind the resize.
 */
const LONGEST_REVEAL_MS = 2300;
/** a resize counts as "in progress" until this long after its last event */
const RESIZE_SETTLE_MS = 500;
/**
 * An element is revealed when 12 % of it is visible — or, for elements taller than the viewport (the long legal text card),
 * when it covers 12 % of the viewport height; otherwise a 6000px card would stay hidden until scrolled into far enough.
 * The 1 % threshold steps let the observer report a tall element's growing visible part.
 */
const SHOW_RATIO = 0.12;
const THRESHOLDS = Array.from({ length: 13 }, (_, i) => i / 100);
export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    let resizing = false;
    let resizeTimer: ReturnType<typeof setTimeout> | undefined;
    const onResize = () => {
      resizing = true;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => (resizing = false), RESIZE_SETTLE_MS);
    };
    addEventListener("resize", onResize);

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          if (entry.intersectionRatio < SHOW_RATIO && entry.intersectionRect.height < innerHeight * SHOW_RATIO) continue;
          const el = entry.target;
          io.unobserve(el);
          if (resizing) {
            // shown by the reflow of a resize: no entrance animation
            el.removeAttribute("data-reveal");
            continue;
          }
          el.setAttribute("data-revealed", "");
          const delay = parseFloat(getComputedStyle(el).getPropertyValue("--reveal-delay")) || 0;
          setTimeout(() => {
            el.removeAttribute("data-reveal");
            el.removeAttribute("data-revealed");
          }, delay + LONGEST_REVEAL_MS);
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: THRESHOLDS },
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
      removeEventListener("resize", onResize);
      clearTimeout(resizeTimer);
      mo.disconnect();
      io.disconnect();
    };
  }, [pathname]);

  return null;
}
