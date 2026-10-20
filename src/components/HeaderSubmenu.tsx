"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { SERVICES } from "@/lib/routes";


const CLOSE_DELAY = 150;

/**
 * Desktop "Leistungen" dropdown (Figma "submenu" 9403:10371).
 * Opens on mouse hover and on click / keyboard; Escape, outside click and focus leaving close it.
 * The panel hangs 20px left of the trigger and overlaps its last pixel row, so its red top line
 * (9403:10458) sits exactly where a nav item's underline would be.
 */
export default function HeaderSubmenu({ label }: { label: string }) {
  const [open, setOpen] = useState(false);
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
        onClick={() => {
          if (openedByHover.current) {
            openedByHover.current = false;
            setOpen(true);
            return;
          }
          setOpen((v) => !v);
        }}
        className={`flex cursor-pointer items-center gap-1 border-b border-transparent pt-[10px] pb-[9px] text-body transition-colors hover:text-red-dark ${
          open ? "text-red-dark" : ""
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
            className={`absolute inset-0 transition-opacity ${open ? "opacity-0" : ""}`}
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
      </button>

      {/* 260 wide: 1px border + 19px padding = Figma's 20px inner padding (inside stroke) around 220px items */}
      <div
        id={id}
        className={`absolute top-[calc(100%-1px)] -left-5 w-[260px] border border-blue/10 bg-light/80 p-[19px] backdrop-blur-glass motion-reduce:transition-none ${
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
                className="block text-[15px] leading-5 transition-colors hover:text-red-dark"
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
