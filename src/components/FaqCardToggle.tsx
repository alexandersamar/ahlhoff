"use client";

import { useEffect } from "react";

/**
 * Makes the whole FAQ card a toggle, not only the question row (<summary>): a click anywhere else on an
 * `details.accordion` card opens / closes it — unless the visitor is selecting text. Renders nothing.
 */
export default function FaqCardToggle() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element;
      const card = target.closest?.("details.accordion") as HTMLDetailsElement | null;
      if (!card || target.closest("summary, a, button, input, textarea, select")) return;
      if (getSelection()?.toString()) return;
      card.open = !card.open;
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
