"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { allowHelp, CONSENT_EVENT, helpAllowed } from "@/lib/consent";
import { CARD } from "@/lib/styles";
import { useLocale } from "@/lib/use-locale";

/** URL from the client's brief (fragdeinekanzlei.de help center, module flags as given) */
const SRC =
  "https://www.fragdeinekanzlei.de/?visitor.kommunikation=false&visitor.duo=true&visitor.meineSteuern=true&visitor.tabula=false&visitor.personal=true&visitor.erechnung=true";

/**
 * The help center iframe. Consent-gated like the map (DSGVO): nothing loads from fragdeinekanzlei.de until "Alle
 * akzeptieren" in the cookie notice or the switch card here ("Externe Inhalte erlauben", the map's variant).
 */
export default function HelpCenterFrame() {
  const en = useLocale() === "en";
  const [allowed, setAllowed] = useState(false);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    const sync = () => setAllowed(helpAllowed());
    sync();
    window.addEventListener(CONSENT_EVENT, sync);
    return () => window.removeEventListener(CONSENT_EVENT, sync);
  }, []);

  if (allowed)
    return (
      <iframe
        src={SRC}
        title={en ? "Help centre" : "Hilfe-Center"}
        loading="lazy"
        allowFullScreen
        className={`${CARD} block h-full min-h-[80vh] w-full border-0`}
      />
    );

  const on = flipped;
  const flip = () => {
    if (on) return;
    setFlipped(true);
    setTimeout(allowHelp, 450); // let the knob finish its slide first
  };

  return (
    <div className={`${CARD} grid min-h-[50vh] place-items-center p-5`}>
      <div className="flex w-full max-w-[380px] flex-col gap-4 bg-white p-5 shadow-3">
        <div className="flex items-center gap-3">
          <Image src="/images/ui/cookie.svg" alt="" width={30} height={30} className="shrink-0" />
          <label htmlFor="help-consent" className="flex-1 text-[15px] leading-[20px] font-extrabold">
            {en ? "Allow external content" : "Externe Inhalte erlauben"}
          </label>
          <button
            id="help-consent"
            type="button"
            role="switch"
            aria-checked={on}
            onClick={flip}
            className={`relative h-7 w-12 shrink-0 rounded-pill transition-colors ${on ? "bg-blue" : "bg-dark/20"}`}
          >
            <span
              className={`absolute top-1 left-1 size-5 rounded-full bg-white shadow-3 transition-transform duration-300 ease-[cubic-bezier(.34,1.56,.64,1)] ${on ? "translate-x-5" : ""}`}
            />
          </button>
        </div>
        <p className="text-[13px] leading-[18px] text-dark/60">
          {en
            ? "The help centre is provided by fragdeinekanzlei.de. Loading it sends your IP address to this provider."
            : "Das Hilfe-Center wird von fragdeinekanzlei.de bereitgestellt. Beim Laden wird Ihre IP-Adresse an diesen Anbieter übertragen."}
        </p>
      </div>
    </div>
  );
}
