"use client";

import { useEffect } from "react";

/** How much slower than the page the hero photo moves (client's pick: 10 %). */
const SPEED = 0.1;

/**
 * Parallax of the first-screen photo (homepage, Über uns — client's pick): the framed office photo and the team cut-out
 * (`[data-parallax]` in Hero) move together, 10 % slower than the page. Desktop only (from lg, where the photo sits beside
 * the text); off with prefers-reduced-motion. Only while the hero is near the viewport.
 */
export default function HeroParallax() {
  useEffect(() => {
    const layers = [...document.querySelectorAll<HTMLElement>("[data-parallax]")];
    if (!layers.length) return;
    const desktop = matchMedia("(min-width: 1024px)");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    const apply = () => {
      raf = 0;
      const on = desktop.matches && !reduced.matches;
      const y = on ? Math.min(window.scrollY, window.innerHeight * 1.5) * SPEED : 0;
      for (const el of layers) el.style.transform = y ? `translate3d(0, ${y}px, 0)` : "";
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    apply();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    return () => {
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
      cancelAnimationFrame(raf);
      for (const el of layers) el.style.transform = "";
    };
  }, []);
  return null;
}
