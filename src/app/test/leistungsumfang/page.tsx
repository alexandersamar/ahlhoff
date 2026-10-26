import type { Metadata } from "next";
import Image from "next/image";
import PageShell from "@/components/PageShell";
import { SERVICE_EXTRAS } from "@/lib/services-content";
import { CARD } from "@/lib/styles";

/* TEST PAGE (not linked, noindex): three ways to replace the repeated icon in the "Leistungsumfang" cards. Delete when decided. */
export const metadata: Metadata = { title: "Test – Leistungsumfang", robots: { index: false, follow: false } };

const SCOPE = SERVICE_EXTRAS["erstellung-jahresabschluesse-finanzbuchfuehrungen"].scope;
const RING =
  "grid size-16 shrink-0 place-items-center rounded-full border border-blue/20 bg-linear-to-b from-blue/10 to-blue/0 bg-origin-border xl:size-20";
const TITLE = "text-[18px] leading-[24px] font-extrabold tracking-[-0.05em] 2xl:text-[20px] 2xl:leading-[26px]";

/** Magnific previews (black PNG, tinted blue for the preview); the final icons would be SVGs in our stroke, € instead of $ */
const ICONS = [
  { src: "https://cdn-icons-png.magnific.com/256/12692/12692296.png", href: "https://www.magnific.com/icon/balance-sheet_12692296", label: "Bilanz mit Waage" },
  { src: "https://cdn-icons-png.magnific.com/256/4696/4696483.png", href: "https://www.magnific.com/icon/calculator_4696483", label: "Buch + Rechner" },
  { src: "https://cdn-icons-png.magnific.com/256/2830/2830566.png", href: "https://www.magnific.com/icon/salary_2830566", label: "Lohnabrechnung" },
];
const TINT = "[filter:invert(29%)_sepia(62%)_saturate(1050%)_hue-rotate(196deg)_brightness(92%)_contrast(90%)]";

function Items({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-2">
      {items.map((item) => (
        <li key={item} className="flex gap-[10px] leading-[26px] tracking-[-0.03em] text-dark/80">
          <span aria-hidden className="flex h-[26px] shrink-0 items-center">
            <span className="h-[1.5px] w-3 bg-red" />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

const VARIANTS = [
  {
    name: "Jetzt: dieselbe Icon dreimal",
    head: () => (
      <span className={RING}>
        <Image src="/images/services/icon-jahresabschluss.svg" alt="" width={34} height={34} />
      </span>
    ),
  },
  {
    name: "Variante 1: Nummern im Kreis",
    head: (i: number) => (
      <span className={`${RING} text-step-number font-bold text-blue max-md:text-[28px] max-md:leading-8 lg:max-xl:text-[28px] lg:max-xl:leading-8`}>
        {String(i + 1).padStart(2, "0")}
      </span>
    ),
  },
  {
    name: "Variante 2: eigene Icon je Block (Magnific-Vorschau)",
    head: (i: number) => (
      <span className={RING}>
        {/* eslint-disable-next-line @next/next/no-img-element -- remote preview on a test page */}
        <img src={ICONS[i].src} alt="" width={34} height={34} className={`size-[34px] ${TINT}`} />
      </span>
    ),
  },
  {
    name: "Variante 3: ohne Icon, rote Linie über dem Titel",
    head: () => <span aria-hidden className="h-[2px] w-10 bg-red" />,
  },
];

export default function LeistungsumfangTestPage() {
  return (
    <PageShell>
      <div className="container-site flex flex-col gap-[60px] pt-[150px] pb-[120px]">
        <h1 className="font-display text-h2 font-bold uppercase">Leistungsumfang — Varianten</h1>
        {VARIANTS.map((v) => (
          <section key={v.name} className="flex flex-col gap-5">
            <h2 className="text-[20px] leading-[26px] font-extrabold">{v.name}</h2>
            <div className="grid gap-[10px] lg:grid-cols-3">
              {SCOPE.map((block, i) => (
                <div key={block.title} className={`${CARD} flex flex-col gap-5 p-[30px]`}>
                  {v.head(i)}
                  <h3 className={TITLE}>{block.title}</h3>
                  <Items items={block.items} />
                </div>
              ))}
            </div>
            {v.name.startsWith("Variante 2") && (
              <p className="text-[14px] leading-5 text-dark/60">
                Icons:{" "}
                {ICONS.map((ic, i) => (
                  <a key={ic.href} href={ic.href} target="_blank" rel="noopener noreferrer" className="text-blue underline">
                    {ic.label}
                    {i < ICONS.length - 1 ? " · " : ""}
                  </a>
                ))}{" "}
                — final als SVG in unserer Linienstärke und mit € statt $.
              </p>
            )}
          </section>
        ))}
      </div>
    </PageShell>
  );
}
