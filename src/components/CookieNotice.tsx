"use client";

import Image from "next/image";
import { useEffect, useState, type CSSProperties } from "react";
import { CONSENT_EVENT, getConsent, setConsent, type Consent } from "@/lib/consent";
import { useLocale } from "@/lib/use-locale";

/** Horizontal drift of each falling crumb (px); they start one after another. */
const CRUMBS = [-10, -3, 4, 10, -6, 7];

/**
 * Small cookie notice (chosen variant 6 "Krümel"): a white card bottom-left that rises in a moment after load;
 * crumbs keep falling from the cookie. Shown until a choice is stored (see `@/lib/consent`).
 */
export default function CookieNotice() {
  const en = useLocale() === "en";
  const [state, setState] = useState<"hidden" | "open" | "closing">("hidden");

  useEffect(() => {
    // let the hero entrance play first
    const t = getConsent() ? undefined : setTimeout(() => setState("open"), 1200);
    // reopened from the footer ("Cookie-Einstellungen" resets the choice)
    const reopen = () => !getConsent() && setState("open");
    window.addEventListener(CONSENT_EVENT, reopen);
    return () => {
      clearTimeout(t);
      window.removeEventListener(CONSENT_EVENT, reopen);
    };
  }, []);

  useEffect(() => {
    if (state !== "closing") return;
    const t = setTimeout(() => setState("hidden"), 450);
    return () => clearTimeout(t);
  }, [state]);

  if (state === "hidden") return null;

  const choose = (value: Consent) => {
    setConsent(value);
    setState("closing");
  };

  return (
    <div
      role="region"
      aria-label={en ? "Cookie notice" : "Cookie-Hinweis"}
      className={`fixed right-5 bottom-5 left-5 z-50 flex items-start gap-4 bg-white p-4 shadow-3 sm:right-auto sm:w-[340px] motion-reduce:animate-none ${
        state === "closing" ? "animate-cookie-out" : "animate-cookie-in"
      }`}
    >
      <span className="relative shrink-0">
        <Image src="/images/ui/cookie.svg" alt="" width={36} height={36} />
        {CRUMBS.map((dx, i) => (
          <span
            key={i}
            aria-hidden
            className="absolute top-7 left-4 size-[3px] animate-cookie-crumb rounded-full bg-blue motion-reduce:hidden"
            style={{ "--dx": `${dx}px`, animationDelay: `${1 + i * 0.18}s` } as CSSProperties}
          />
        ))}
      </span>
      <div className="flex flex-col gap-3">
        <p className="text-[14px] leading-[20px] text-dark/80">{en ? "We use cookies to improve our website." : "Wir verwenden Cookies, um unsere Website zu verbessern."}</p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <button
            type="button"
            onClick={() => choose("all")}
            className="inline-flex h-9 items-center rounded-pill bg-red px-4 text-[14px] leading-none font-bold whitespace-nowrap text-white shadow-button-inset transition-[background-color,box-shadow] hover:bg-red-dark hover:shadow-button-inset-hover"
          >
            {en ? "Accept all" : "Alle akzeptieren"}
          </button>
          <button
            type="button"
            onClick={() => choose("necessary")}
            className="text-[13px] font-bold whitespace-nowrap text-blue underline-offset-2 hover:underline"
          >
            {en ? "Necessary only" : "Nur notwendige"}
          </button>
        </div>
      </div>
    </div>
  );
}
