import Image from "next/image";
import { MAPS_URL } from "@/components/ContactMap";
import { revealDelay } from "@/lib/reveal";
import { CARD } from "@/lib/styles";

const ITEMS = [
  {
    label: "Telefon",
    value: "(030) 306985-0",
    // office hours from the firm's Google Business profile (Mo–Do 08:00–16:30, Fr 08:00–16:00, Sa/So geschlossen)
    note: "Mo–Do 08:00–16:30 · Fr 08:00–16:00",
    href: "tel:+49303069850",
    icon: "/images/social/phone.svg",
  },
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

/** Row of contact details with blue icon circles (Kontakt page, under the title): stacked below lg, 3 in a row from lg. */
export default function ContactStrip() {
  return (
    <ul className="grid gap-[10px] lg:grid-cols-3">
      {ITEMS.map((item, i) => {
        const body = (
          <>
            <span className="grid size-[52px] shrink-0 place-items-center rounded-full bg-blue shadow-button-inset transition-[background-color,box-shadow] group-hover:bg-red-dark group-hover:shadow-button-inset-hover">
              <Image src={item.icon} alt="" width={20} height={20} className="size-5" />
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="text-body leading-[26px] tracking-[-0.03em] text-dark/60">{item.label}</span>
              <span className="text-[18px] leading-[24px] font-bold tracking-[-0.05em] transition-colors group-hover:text-blue 2xl:text-[20px] 2xl:leading-[26px]">
                {item.value}
              </span>
              {"note" in item && <span className="mt-1 text-[13px] leading-[18px] text-dark/60">{item.note}</span>}
            </span>
          </>
        );
        // homepage values: card surface = CARD (Leistungen / steps cards); padding = hero info-bar item (20 × 30, scaled
        // on the desktop steps); icon ↔ text = Team card name ↔ LinkedIn (20, scaled); circle = LinkedIn button (52, glyph 20);
        // label / value = homepage Kontakt details (16/26 · 18/24 → 20/26)
        const cls = `${CARD} group flex h-full items-center gap-5 px-[30px] py-5 lg:gap-[calc(var(--s)*20px)] lg:px-[calc(var(--s)*30px)]`;
        return (
          <li key={item.label} data-reveal style={revealDelay(i * 80)}>
            <a href={item.href} {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={cls}>
              {body}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
