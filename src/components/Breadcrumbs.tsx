import Link from "next/link";
import type { PageLink } from "@/lib/routes";

/** "Startseite / Leistungen / …" — the last item is the current page (no link). */
/** `center`: always centred; otherwise centred below lg, left from lg. */
export default function Breadcrumbs({ items, className = "", center = false }: { items: PageLink[]; className?: string; center?: boolean }) {
  return (
    <nav aria-label="Brotkrümelnavigation" className={className}>
      <ol className={`flex flex-wrap items-center justify-center ${center ? "" : "lg:justify-start"} gap-x-[10px] gap-y-1 text-[14px] leading-5 text-dark/60`}>
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.href} className="flex items-center gap-[10px]">
              {last ? (
                <span aria-current="page" className="text-dark">
                  {item.label}
                </span>
              ) : (
                <>
                  <Link href={item.href} className="transition-colors hover:text-blue">
                    {item.label}
                  </Link>
                  <span aria-hidden className="h-px w-3 bg-current" />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
