import Image from "next/image";
import Link from "next/link";
import { SERVICES } from "@/lib/routes";

/** Number of identical copies in the track — must be even so the -50% keyframe loops seamlessly. */
const COPIES = 4;

function List({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center gap-10 pr-10" aria-hidden={hidden || undefined}>
      {SERVICES.map((item) => (
        <li key={item.label} className="flex items-center gap-10">
          {/* The 6 services (same as the Leistungen block), each linking to its page. Figma hover: text + underline at 40% white.
              The duplicated copies (for the seamless loop) are aria-hidden, so their links are taken out of the tab order. */}
          <Link
            href={item.href}
            tabIndex={hidden ? -1 : undefined}
            className="border-b border-transparent pt-[5px] pb-[4px] font-medium whitespace-nowrap text-white transition-colors hover:border-white/40 hover:text-white/40 focus-visible:border-white/40 focus-visible:text-white/40"
          >
            {item.label}
          </Link>
          <Image src="/images/ticker/circle.svg" alt="" width={6} height={6} className="shrink-0" />
        </li>
      ))}
    </ul>
  );
}

/** Blue marquee strip under the hero (Figma "line", 1920×60). */
export default function Ticker() {
  return (
    <section aria-label="Unsere Schwerpunkte" data-ticker data-header-dark className="overflow-hidden bg-blue py-[15px]">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none">
        {Array.from({ length: COPIES }, (_, i) => (
          <List key={i} hidden={i > 0} />
        ))}
      </div>
    </section>
  );
}
