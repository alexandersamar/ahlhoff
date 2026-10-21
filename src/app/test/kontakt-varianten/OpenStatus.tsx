"use client";

import { useEffect, useState } from "react";

/** Office hours (Mo–Do 08:00–16:30, Fr 08:00–16:00) in Berlin time; 0 = Sunday. */
const HOURS: Record<number, [number, number] | null> = {
  0: null,
  1: [8 * 60, 16 * 60 + 30],
  2: [8 * 60, 16 * 60 + 30],
  3: [8 * 60, 16 * 60 + 30],
  4: [8 * 60, 16 * 60 + 30],
  5: [8 * 60, 16 * 60],
  6: null,
};
const DAY = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];
const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

function status(now: Date) {
  const berlin = new Date(now.toLocaleString("en-US", { timeZone: "Europe/Berlin" }));
  const day = berlin.getDay();
  const min = berlin.getHours() * 60 + berlin.getMinutes();
  const today = HOURS[day];
  if (today && min >= today[0] && min < today[1]) return { open: true, text: `Jetzt erreichbar · bis ${hhmm(today[1])} Uhr` };
  for (let i = 0; i < 8; i++) {
    const d = (day + i) % 7;
    const h = HOURS[d];
    if (h && (i > 0 || min < h[0])) return { open: false, text: `Geschlossen · ab ${i === 0 ? "heute" : i === 1 ? "morgen" : DAY[d]} ${hhmm(h[0])} Uhr` };
  }
  return { open: false, text: "Geschlossen" };
}

/**
 * Live "open now" line (variant 4) — rendered on the client only, as the time is the visitor's.
 * `at` (ISO date) freezes it at that moment — for showing every state on the test page.
 */
export default function OpenStatus({ at }: { at?: string } = {}) {
  const [s, setS] = useState<ReturnType<typeof status> | null>(null);
  useEffect(() => {
    const tick = () => setS(status(at ? new Date(at) : new Date()));
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, [at]);
  if (!s) return <span className="invisible">–</span>;
  return (
    <span className="inline-flex items-center gap-[6px]">
      <span aria-hidden className={`size-2 rounded-full ${s.open ? "bg-blue" : "bg-red"}`} />
      {s.text}
    </span>
  );
}
