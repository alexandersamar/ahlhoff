import Image from "next/image";
import { phoneLabel } from "@/lib/firm";
import type { Locale } from "@/lib/i18n";

const LINKS = [
  {
    label: { de: "Anrufen: (030) 306985-0", en: "Call: +49 30 306985-0" },
    text: "(030) 306985-0",
    href: "tel:+49303069850",
    icon: "/images/social/phone.svg",
    h: 20,
  },
  {
    label: { de: "E-Mail an email@ahlhoff.de", en: "E-mail email@ahlhoff.de" },
    text: "email@ahlhoff.de",
    href: "mailto:email@ahlhoff.de",
    icon: "/images/social/mail.svg",
    h: 20,
  },
  {
    label: { de: "Anfahrt: Kaiserdamm 31, 14057 Berlin", en: "Directions: Kaiserdamm 31, 14057 Berlin" },
    text: "Kaiserdamm 31, 14057 Berlin",
    href: "https://maps.google.com/?q=Kaiserdamm+31,+14057+Berlin",
    icon: "/images/social/location.svg",
    h: 20,
  },
];

/**
 * Figma "fixed social" (standard 9403:10479, hover 9403:10494): 50×192 blue strip pinned to the right viewport edge
 * at y≈380. Always visible (on narrow screens it overlaps the content's right edge — intended).
 * Hover/focus: the rail icon drops to white/60 and a red-dark pill (h 50, padding 15/15/15/20, text Regular 16/20,
 * no icon, left radius 50, flipped inner shadow) slides out flush against the rail's left edge, vertically centred on the icon. The pill lives inside
 * the link, so the pointer can move onto it without losing the hover.
 */
export default function SocialRail({ locale = "de" }: { locale?: Locale }) {
  return (
    <nav
      aria-label={locale === "en" ? "Quick contact" : "Schnellkontakt"}
      // vertically centred in the window; narrower below lg (40×40 cells instead of 50×60)
      className="fixed top-1/2 right-0 z-40 -translate-y-1/2 w-10 border lg:w-[50px] bg-blue [border-image:linear-gradient(to_right,color-mix(in_srgb,var(--color-white)_20%,transparent),transparent)_1] backdrop-blur-glass"
    >
      <ul className="flex flex-col items-center py-[4px]">
        {LINKS.map((l, i) => (
          <li key={l.href} className="flex w-full flex-col items-center">
            {i > 0 && <span aria-hidden className="h-px w-4 bg-white/20 lg:w-5" />}
            <a
              href={l.href}
              aria-label={l.label[locale]}
              className="group relative grid h-10 w-full place-items-center lg:h-[60px]"
              {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              <Image
                src={l.icon}
                alt=""
                width={20}
                height={l.h}
                className="transition-opacity group-hover:opacity-60 group-focus-visible:opacity-60 motion-reduce:transition-none"
              />
              {/* right: 100% + the rail's 1px border → the pill ends exactly at the rail's outer left edge (Figma x=-w).
                  The ::after bridges that 1px border so moving the pointer onto the pill keeps the hover. */}
              <span
                aria-hidden
                className="pointer-events-none absolute top-1/2 right-[calc(100%+1px)] flex -translate-y-1/2 translate-x-[10px] items-center rounded-l-[50px] bg-red-dark py-[15px] pr-[15px] pl-5 text-body whitespace-nowrap text-white opacity-0 shadow-button-inset-hover transition-[opacity,translate] after:absolute after:inset-y-0 after:left-full after:w-px group-hover:pointer-events-auto group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 motion-reduce:transition-none"
              >
                {l.href.startsWith("tel:") ? phoneLabel(locale) : l.text}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
