"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { revealDelay } from "@/lib/reveal";
import { servicesFor } from "@/lib/routes";
import { useLocale } from "@/lib/use-locale";


const CLOSE_DELAY = 150;

/**
 * Active underline / submenu top on the header's bottom line (client, Figma header 9403:6945): nav items are 40 high and
 * centred in the bar, so the line row sits (bar − 40) / 2 − 1 below an item — 34px in the 110 bar, 19px in the 80 one.
 */
export const navLineTop = (scrolled: boolean) => (scrolled ? "top-[calc(100%+19px)]" : "top-[calc(100%+34px)]");

/**
 * Desktop "Leistungen" dropdown (Figma "submenu" 9403:10371).
 * Opens on mouse hover and on click / keyboard; Escape, outside click and focus leaving close it.
 * The panel hangs 20px left of the trigger from the header's bottom line, so its red top line (9403:10458) sits
 * exactly where a nav item's underline is (`navLineTop`).
 * `active` (on a service page): the trigger gets the nav's active state (blue + underline, no hover), like "Blog" on an
 * article; the current service is blue in the panel.
 */
export default function HeaderSubmenu({ label, active = false, scrolled = false }: { label: string; active?: boolean; scrolled?: boolean }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const SERVICES = servicesFor(useLocale());
  const current = (href: string) => pathname === href || `${pathname}/` === href;
  const id = useId();
  const rootRef = useRef<HTMLLIElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  // A click right after a hover-open pins the menu instead of closing it again.
  const openedByHover = useRef(false);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      if (rootRef.current?.contains(document.activeElement)) buttonRef.current?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  return (
    <li
      ref={rootRef}
      className="relative"
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        clearTimeout(closeTimer.current);
        if (!open) openedByHover.current = true;
        setOpen(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        closeTimer.current = setTimeout(() => setOpen(false), CLOSE_DELAY);
      }}
      onBlur={(e) => {
        if (!rootRef.current?.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        aria-current={active ? "page" : undefined}
        onClick={() => {
          if (openedByHover.current) {
            openedByHover.current = false;
            setOpen(true);
            return;
          }
          setOpen((v) => !v);
        }}
        className={`relative flex cursor-pointer items-center gap-1 py-[10px] text-body transition-colors ${
          open ? "text-red-dark" : active ? "text-blue" : "hover:text-red-dark"
        }`}
      >
        {label}
        {/* Chevron turns 180° (around its centre 5,12) and fades from dark to the red-dark Figma export */}
        <span
          aria-hidden
          className={`relative h-5 w-2.5 shrink-0 origin-[50%_60%] transition-[rotate] motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
        >
          <Image
            src="/images/header/chevron-down.svg"
            alt=""
            width={10}
            height={20}
            className={`absolute inset-0 transition-opacity ${open || active ? "opacity-0" : ""}`}
          />
          {/* active: the same chevron in blue (the dark export as a mask) */}
          <span
            className={`absolute inset-0 bg-blue [mask:url(/images/header/chevron-down.svg)_center/10px_20px_no-repeat] transition-opacity ${active && !open ? "" : "opacity-0"}`}
          />
          {/* the red export points up — pre-rotated so the turning wrapper brings it to exactly Figma's open state */}
          <Image
            src="/images/header/chevron-up-active.svg"
            alt=""
            width={10}
            height={20}
            className={`absolute inset-0 origin-[50%_60%] rotate-180 transition-opacity ${open ? "" : "opacity-0"}`}
          />
        </span>
        {active && !open && (
          // outer span follows the header height (110 → 80), the inner one draws itself on load
          <span
            aria-hidden
            className={`absolute inset-x-0 h-px transition-[top] duration-200 ease-[ease] motion-reduce:transition-none ${navLineTop(scrolled)}`}
          >
            <span className="block h-full bg-blue" data-reveal="line-center" style={revealDelay(500)} />
          </span>
        )}
      </button>

      {/* 340 wide (client: wider than Figma 260 for the long v3.1 names): 1px border + 19px padding = Figma's 20px inner padding */}
      <div
        id={id}
        className={`absolute z-10 ${navLineTop(scrolled)} -left-5 w-[340px] border border-blue/10 bg-light/80 p-[19px] shadow-3 backdrop-blur-glass motion-reduce:transition-none ${
          // opening: visibility flips instantly (items focusable at once), only opacity fades;
          // closing: visibility is transitioned too, so the panel stays visible while it fades out
          open
            ? "visible translate-y-0 opacity-100 transition-[opacity,translate]"
            : "invisible -translate-y-1 opacity-0 transition-[opacity,translate,visibility]"
        }`}
      >
        <span aria-hidden className="absolute -inset-x-px -top-px h-px bg-red-dark" />
        <ul className="flex flex-col gap-[10px]">
          {SERVICES.map((s, i) => (
            <li key={s.label} className={i > 0 ? "border-t border-blue/10 pt-[10px]" : undefined}>
              <Link
                href={s.href}
                onClick={() => setOpen(false)}
                aria-current={current(s.href) ? "page" : undefined}
                className={`block text-[15px] leading-5 transition-colors ${current(s.href) ? "text-blue" : "hover:text-red-dark"}`}
              >
                {s.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}
