"use client";

import { resetConsent } from "@/lib/consent";
import { useLocale } from "@/lib/use-locale";

/** Footer link that reopens the cookie notice so visitors can change their choice (DSGVO: withdrawal). */
export default function CookieSettingsButton({ className = "" }: { className?: string }) {
  return (
    <button type="button" onClick={resetConsent} className={className}>
      {useLocale() === "en" ? "Cookie settings" : "Cookie-Einstellungen"}
    </button>
  );
}
