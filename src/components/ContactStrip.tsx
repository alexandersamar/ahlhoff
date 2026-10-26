import Image from "next/image";
import type { ReactNode } from "react";
import { MAPS_URL } from "@/components/ContactMap";
import { revealDelay } from "@/lib/reveal";
import { phoneLabel } from "@/lib/firm";
import type { Locale } from "@/lib/i18n";
import { CARD } from "@/lib/styles";

export type ContactItem = {
  label: string;
  value: ReactNode;
  /** small second line under the value (13/18, like a role) */
  note?: ReactNode;
  href?: string;
  external?: boolean;
  /** icon in the blue circle; omitted → dashed placeholder (icon still to come from Figma) */
  icon?: string;
};

export const CONTACT_ITEMS: ContactItem[] = [
  { label: "Telefon", value: "(030) 306985-0", href: "tel:+49303069850", icon: "/images/social/phone.svg" },
  { label: "E-Mail", value: "email@ahlhoff.de", href: "mailto:email@ahlhoff.de", icon: "/images/social/mail.svg" },
  {
    label: "Adresse",
    // 960 step: two lines, broken after the street like the homepage Kontakt details
    value: (
      <>
        Kaiserdamm 31,
        <br className="hidden lg:max-xl:inline" /> 14057 Berlin
      </>
    ),
    href: MAPS_URL,
    external: true,
    icon: "/images/social/location.svg",
  },
];

/**
 * Row of contact details with blue icon circles (Kontakt page, under the title): stacked below lg, 3 in a row from lg.
 * `items` / `className` replace the default list and grid (used by the variant test page).
 */
const LABEL_EN: Record<string, string> = { Telefon: "Phone", "E-Mail": "E-mail", Adresse: "Address" };

export default function ContactStrip({
  items = CONTACT_ITEMS,
  className = "lg:grid-cols-3",
  locale = "de",
}: { items?: ContactItem[]; className?: string; locale?: Locale } = {}) {
  if (locale === "en")
    items = items.map((it) => ({ ...it, label: LABEL_EN[it.label] ?? it.label, value: it.href?.startsWith("tel:") ? phoneLabel("en") : it.value }));
  return (
    <ul className={`grid gap-[10px] ${className}`}>
      {items.map((item, i) => {
        const body = (
          <>
            {item.icon ? (
              <span className="grid size-[52px] shrink-0 place-items-center rounded-full bg-blue shadow-button-inset transition-[background-color,box-shadow] group-hover:bg-red-dark group-hover:shadow-button-inset-hover">
                <Image src={item.icon} alt="" width={20} height={20} />
              </span>
            ) : (
              <span aria-hidden className="size-[52px] shrink-0 rounded-full border border-dashed border-blue/40" />
            )}
            {/* label + value, the note 4 below */}
            <span className="flex min-w-0 flex-col gap-1">
              <span className="flex flex-col">
                <span className="text-body leading-[26px] tracking-[-0.03em] text-dark/60">{item.label}</span>
                <span className="text-[18px] leading-[24px] font-bold tracking-[-0.05em] transition-colors group-hover:text-blue 2xl:text-[20px] 2xl:leading-[26px]">
                  {item.value}
                </span>
              </span>
              {item.note && <span className="text-[13px] leading-[18px] text-dark/60">{item.note}</span>}
            </span>
          </>
        );
        // homepage values: card surface = CARD (Leistungen / steps cards); padding = hero info-bar item (20 × 30, scaled
        // on the desktop steps); icon ↔ text = Team card name ↔ LinkedIn (20, scaled); circle = LinkedIn button (52, glyph 20);
        // label / value = homepage Kontakt details (16/26 · 18/24 → 20/26)
        const cls = `${CARD} group flex h-full items-center gap-5 px-[30px] py-5 lg:gap-[calc(var(--s)*20px)] lg:px-[calc(var(--s)*30px)]`;
        return (
          <li key={item.label} data-reveal style={revealDelay(i * 80)}>
            {item.href ? (
              <a href={item.href} {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={cls}>
                {body}
              </a>
            ) : (
              <div className={cls}>{body}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
