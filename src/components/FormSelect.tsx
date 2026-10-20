"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";

/**
 * Custom select (Figma "form - dropdown" 9409:10653): a select-only combobox button + listbox.
 * Closed: the regular glass field. Open: the "active" field state (fill white/10, stroke white/40) with an up chevron,
 * list panel 10px below
 * (glass: white/20 fill + border, blur 30, 20px padding incl. the inside stroke, 14/20 rows split by 1px white/20 lines;
 * selected row white, the others white/60). Focus stays on the button (aria-activedescendant).
 * The value is submitted through a hidden input, so FormData works as with a native <select>.
 */
export default function FormSelect({
  label,
  name,
  options,
  open,
  onOpenChange,
  labelClassName,
  fieldClassName,
}: {
  label: string;
  name: string;
  options: string[];
  /** controlled by the form so only one list is open at a time */
  open: boolean;
  onOpenChange: (open: boolean) => void;
  labelClassName: string;
  fieldClassName: string;
}) {
  const id = useId();
  const labelId = `${id}-label`;
  const listId = `${id}-list`;
  const optionId = (i: number) => `${id}-opt-${i}`;
  const [value, setValue] = useState(options[0]);
  const [active, setActive] = useState(0);
  // underline the active row only while navigating with the keyboard (mouse hover just brightens it)
  const [keyboardNav, setKeyboardNav] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const typeahead = useRef({ text: "", t: 0 });

  const selected = Math.max(0, options.indexOf(value));

  // close on a pointer press outside the field
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) onOpenChange(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open, onOpenChange]);

  function show(index = selected) {
    setActive(index);
    onOpenChange(true);
  }

  function choose(index: number) {
    setValue(options[index]);
    onOpenChange(false);
    buttonRef.current?.focus();
  }

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>) {
    const last = options.length - 1;
    if (e.key !== "Tab") setKeyboardNav(true);
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        show();
      } else if (e.key === "Home" || e.key === "End") {
        e.preventDefault();
        show(e.key === "Home" ? 0 : last);
      }
      return;
    }
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setActive((i) => Math.min(last, i + 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        setActive((i) => Math.max(0, i - 1));
        break;
      case "Home":
      case "PageUp":
        e.preventDefault();
        setActive(0);
        break;
      case "End":
      case "PageDown":
        e.preventDefault();
        setActive(last);
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        choose(active);
        break;
      case "Escape":
        e.preventDefault();
        e.stopPropagation();
        onOpenChange(false);
        break;
      case "Tab":
        onOpenChange(false);
        break;
      default:
        // type-ahead: jump to the first option starting with the typed characters
        if (e.key.length === 1 && !e.altKey && !e.ctrlKey && !e.metaKey) {
          const now = Date.now();
          const t = typeahead.current;
          t.text = (now - t.t > 500 ? "" : t.text) + e.key.toLowerCase();
          t.t = now;
          const hit = options.findIndex((o) => o.toLowerCase().startsWith(t.text));
          if (hit >= 0) setActive(hit);
        }
    }
  }

  return (
    <div ref={rootRef} className="relative flex flex-col gap-[10px]">
      {/* not a <label>: clicking it would toggle the list; it focuses the field like a native select label */}
      <div id={labelId} className={labelClassName} onClick={() => buttonRef.current?.focus()}>
        {label}
      </div>
      <input type="hidden" name={name} value={value} />
      <button
        ref={buttonRef}
        type="button"
        role="combobox"
        aria-labelledby={labelId}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? optionId(active) : undefined}
        onClick={() => {
          if (open) return onOpenChange(false);
          setKeyboardNav(false);
          show();
        }}
        onKeyDown={onKeyDown}
        // Space is handled on keydown; stop the keyup from also "clicking" the button (Firefox)
        onKeyUp={(e) => e.key === " " && e.preventDefault()}
        className={`${fieldClassName} flex cursor-pointer items-center gap-[10px] text-left ${open ? "border-white/40 bg-white/10" : ""}`}
      >
        <span className="min-w-0 flex-1 text-white/80">{value}</span>
        {/* Figma's open chevron is the closed one turned 180° around its centre (5,12 in the 10×20 box) → rotate it */}
        <Image
          src="/images/contact/select-arrow.svg"
          alt=""
          width={10}
          height={20}
          // the field's padding is 20/18 (text nudge for Chrome) — lift the chevron back to Figma's centre
          className={`relative -top-px shrink-0 origin-[50%_60%] transition-[rotate] motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
        />
      </button>
      <ul
        id={listId}
        role="listbox"
        aria-labelledby={labelId}
        tabIndex={-1}
        className={`absolute top-[calc(100%+10px)] left-0 z-20 flex w-full flex-col gap-[10px] border border-white/20 bg-blue/60 p-[19px] backdrop-blur-glass transition-[opacity,translate,visibility] motion-reduce:transition-none ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
        }`}
      >
        {options.map((o, i) => (
          <li
            key={o}
            id={optionId(i)}
            role="option"
            aria-selected={i === selected}
            // keep focus on the combobox button
            onMouseDown={(e) => e.preventDefault()}
            onMouseEnter={() => {
              setKeyboardNav(false);
              setActive(i);
            }}
            onClick={() => choose(i)}
            // rows split by a 1px white/20 line: 10px gap above it (list gap) and 10px below (padding)
            className={`cursor-pointer text-[15px] leading-5 transition-colors ${
              i > 0 ? "border-t border-white/20 pt-[10px]" : ""
            } ${i === selected || i === active ? "text-white" : "text-white/60"} ${
              keyboardNav && i === active ? "underline underline-offset-4" : ""
            }`}
          >
            {o}
          </li>
        ))}
      </ul>
    </div>
  );
}
