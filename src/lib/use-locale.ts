"use client";

import { usePathname } from "next/navigation";
import { localeFromPath, type Locale } from "@/lib/i18n";

/** Locale of the current page for client components (English pages live under /en/). */
export function useLocale(): Locale {
  return localeFromPath(usePathname() ?? "/");
}
