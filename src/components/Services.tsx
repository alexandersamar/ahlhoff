import Image from "next/image";
import Button from "@/components/Button";
import SectionHeading from "@/components/SectionHeading";
import ServicesCards from "@/components/ServicesCards";
import { RiseMobile } from "@/components/SlideMotion";
import { revealDelay } from "@/lib/reveal";
import type { Locale } from "@/lib/i18n";
import { servicesFor } from "@/lib/routes";

export type Service = {
  kind: "service";
  title: string;
  /** two lines, broken like in Figma from md up */
  text: [string, string];
  icon: string;
};

type Photo = {
  kind: "photo";
  src: string;
  alt: string;
};

type Tile = Service | Photo;

const TILES: Tile[] = [
  {
    kind: "service",
    title: "Erstellung von Jahresabschlüssen und Finanzbuchführungen",
    text: ["Steueroptimiert unter Verwendung", "digitaler Schnittstellen."],
    icon: "/images/services/icon-jahresabschluss.svg",
  },
  {
    kind: "service",
    title: "Planung von Holdingmodellen",
    text: ["Steueroptimale Unternehmensstrukturen", "aufbauen und langfristig absichern."],
    icon: "/images/services/icon-holding.svg",
  },
  {
    kind: "photo",
    src: "/images/services/meeting.jpg",
    alt: "Beratungsgespräch: Mandantin und Berater unterzeichnen Unterlagen",
  },
  {
    kind: "service",
    title: "Steuergestaltung für Kapitalgesellschaften",
    text: ["Laufende Optimierung und", "strategische Beratung."],
    icon: "/images/services/icon-steuergestaltung.svg",
  },
  {
    kind: "service",
    title: "Unternehmensnachfolge",
    text: ["Schenkungs- und Erbschaftsteuer", "gezielt minimieren."],
    icon: "/images/services/icon-nachfolge.svg",
  },
  {
    kind: "service",
    title: "Steuerberatung Privatpersonen\u00a0", // trailing space as in Figma (affects centring)
    text: ["Für Unternehmer, Immobilienbesitzer und Führungskräfte,", "die bestehende Steuergesetze optimal ausschöpfen möchten."],
    icon: "/images/services/icon-privat.svg",
  },
  {
    kind: "photo",
    src: "/images/services/documents.jpg",
    alt: "Zwei Berater prüfen gemeinsam Dokumente",
  },
  {
    kind: "service",
    title: "Digitale Prozessoptimierung\u00a0", // trailing space as in Figma (affects centring)
    text: ["Beratung in allen Bereichen der Digitalisierung", "unter Anwendung moderner KI-Technologie."],
    icon: "/images/services/icon-digital.svg",
  },
  // 7th service (v3.1): the second photo made room for it (3 × 3 grid stays)
  {
    kind: "service",
    title: "Betriebswirtschaftliche Beratung",
    // one paragraph, no manual break (client's pick)
    text: ["Analyse und Optimierung der Kostenstruktur, Kosten- und Leistungsrechnung, Rentabilitäts-, Kosten- und Finanzplanung.", ""],
    icon: "/images/services/icon-betriebswirtschaft.svg",
  },
];

const TILES_EN: Tile[] = [
  {
    kind: "service",
    title: "Annual Financial Statements and Bookkeeping",
    text: ["Tax-optimised, using", "digital interfaces."],
    icon: "/images/services/icon-jahresabschluss.svg",
  },
  {
    kind: "service",
    title: "Holding Structure Planning",
    text: ["Build tax-efficient corporate structures", "and secure them for the long term."],
    icon: "/images/services/icon-holding.svg",
  },
  {
    kind: "photo",
    src: "/images/services/meeting.jpg",
    alt: "Consultation: a client and an adviser signing documents",
  },
  {
    kind: "service",
    title: "Tax Planning for Corporations",
    text: ["Ongoing optimisation and", "strategic advice."],
    icon: "/images/services/icon-steuergestaltung.svg",
  },
  {
    kind: "service",
    title: "Business Succession",
    text: ["Minimise gift and inheritance tax", "in a targeted way."],
    icon: "/images/services/icon-nachfolge.svg",
  },
  {
    kind: "service",
    title: "Tax Advice for Private Individuals",
    text: ["For entrepreneurs, property owners and executives", "who want to make the most of existing tax law."],
    icon: "/images/services/icon-privat.svg",
  },
  {
    kind: "photo",
    src: "/images/services/documents.jpg",
    alt: "Two advisers reviewing documents together",
  },
  {
    kind: "service",
    title: "Digital Process Optimisation",
    text: ["Advice on every aspect of digitalisation", "using modern AI technology."],
    icon: "/images/services/icon-digital.svg",
  },
  {
    kind: "service",
    title: "Business Management Consulting",
    text: ["Analysis and optimisation of cost structures, cost and performance accounting, profitability, cost and financial planning.", ""],
    icon: "/images/services/icon-betriebswirtschaft.svg",
  },
];

/** Figma stroke (1px INSIDE, blue 60%→20% to bottom) is the `stroke-gradient-blue` ::before overlay, so padding is the full Figma padding. */
/* Below lg (660 step and phones) the card is identical everywhere: 40×30 padding, 20 gaps, 64 icon ring, 18/22 title;
   icon ring 64 up to 960, 80 from 1180. */
export function ServiceCard({ service, delay, href, locale = "de" }: { service: Service; delay: number; href: string; locale?: Locale }) {
  return (
    <article className="relative flex h-full flex-col items-center justify-center gap-5 bg-linear-to-b from-white to-white/60 px-[30px] py-10 text-center shadow-3 stroke-gradient-blue backdrop-blur-glass xl:gap-6 xl:py-[60px] 2xl:gap-[30px]" data-reveal style={revealDelay(delay)}>
      <RiseMobile i={0} className="shrink-0">
      <span className="grid size-16 shrink-0 place-items-center rounded-pill border border-blue/20 bg-linear-to-b from-blue/10 to-blue/0 bg-origin-border xl:size-20">
        <Image src={service.icon} alt="" width={34} height={34} />
      </span>
      </RiseMobile>
      <RiseMobile i={1} className="flex flex-col gap-[10px] leading-[26px]">
        <h3 className={`text-[max(18px,round(calc(var(--ts)*24px),1px))] leading-[max(24px,round(calc(var(--ts)*30px),2px))] font-extrabold tracking-[-0.05em] text-dark`}>{service.title}</h3>
        <p className="tracking-[-0.03em] text-dark/60">
          {service.text[0]}
          {/* Figma keeps a trailing space on the first line, which shifts the centred line by half a space. The manual
              break only from 1536 (full-size cards); narrower cards wrap naturally (a forced break left orphan lines). */}
          {service.text[1] && (
            <>
              <span className="hidden 2xl:inline">{"\u00a0"}</span> <br className="hidden 2xl:inline" />
              {service.text[1]}
            </>
          )}
        </p>
      </RiseMobile>
      <RiseMobile i={2}>
        <Button href={href} size="sm">
          {locale === "en" ? "Learn more" : "Mehr erfahren"}<span className="sr-only">: {service.title}</span>
        </Button>
      </RiseMobile>
    </article>
  );
}

/** Photo tile: blue offset plate behind a photo with two chamfered corners (Figma mask). */
function PhotoTile({ photo }: { photo: Photo }) {
  return (
    // Desktop steps: as tall as the row (cards may grow at 1180/960), at least the scaled Figma 398px; chamfers + plate inset scale too
    <div className="relative h-[398px] [--cut:120px] [--cut-tr:119.667px] lg:h-full lg:min-h-[calc(var(--s)*398px)] lg:[--cut-tr:calc(var(--s)*119.667px)] lg:[--cut:calc(var(--s)*120px)]">
      <div aria-hidden className="absolute inset-5 bg-blue lg:inset-[calc(var(--s)*20px)]" />
      <div
        className="absolute inset-0 [clip-path:polygon(0_0,calc(100%-var(--cut-tr))_0,100%_var(--cut-tr),100%_100%,var(--cut)_100%,0_calc(100%-var(--cut)))]"
        data-reveal="curtain"
      >
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="(min-width: 1024px) 467px, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
    </div>
  );
}

/** `number`: eyebrow number ("01" on the homepage); `null` hides it (sub-pages). */
export default function Services({ number = "01", locale = "de" }: { number?: string | null; locale?: Locale } = {}) {
  const en = locale === "en";
  const tiles = en ? TILES_EN : TILES;
  const services = servicesFor(locale);
  return (
    // scroll-mt: arriving from another page (/#leistungen — nav, breadcrumbs, "Alle Leistungen") stops where AnchorScroll
    // stops on the homepage: 10px into the compact header (70px on phones, 80px from md)
    <section id="leistungen" aria-labelledby="leistungen-title" className="relative scroll-mt-[60px] md:scroll-mt-[70px]">
      {/* big logo-icon watermark (Figma 9403:6818): the full 1351×1556 vector at x −391…960 of the 1920 frame, i.e. its
          right edge sits exactly on the centre line → `right-1/2`. Blue 5% fill + background blur 10 → a div masked by
          the (opaque) logo shape so backdrop-filter can apply. Only this layer is clipped to the section, so the cards'
          drop shadows aren't cut off. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-1/2 h-[1556px] w-[1351px] bg-blue/5 backdrop-blur-[5px] [mask:url(/images/services/logo-icon-full.svg)_0_0/1351px_1556px_no-repeat] lg:h-[calc(var(--s)*1556px)] lg:w-[calc(var(--s)*1351px)] lg:[mask-size:calc(var(--s)*1351px)_calc(var(--s)*1556px)]" />
      </div>

      <div className="relative container-site flex flex-col gap-(--hg) pt-[calc(var(--vs)*120px)]">
        <SectionHeading
          id="leistungen-title"
          number={number ?? undefined}
          eyebrow={en ? "Services" : "Leistungen"}
          title={
            en ? (
              <>
                Where we <span className="text-blue">excel</span>
              </>
            ) : (
              <>
                Wo wir wirklich <span className="text-blue">gut</span> sind
              </>
            )
          }
          intro={
            en
              ? "Seven core areas for businesses — from digital bookkeeping to tax planning and business management consulting."
              : "Sieben Kernbereiche für Unternehmen - von der digitalen Buchführung bis zur steuerlichen Gestaltung sowie der betriebswirtschaftlichen Beratung."
          }
        />

        <ServicesCards
          tiles={tiles.map((tile, i) => ({
            key: tile.kind === "service" ? tile.title : tile.src,
            photo: tile.kind === "photo",
            delay: (i % 3) * 100,
            node:
              tile.kind === "service" ? (
                <ServiceCard
                  service={tile}
                  delay={(i % 3) * 100}
                  // "Mehr erfahren" opens the service's page (SERVICES is in the same order as the service tiles)
                  href={services[tiles.filter((t) => t.kind === "service").indexOf(tile)].href}
                  locale={locale}
                />
              ) : (
                <PhotoTile photo={tile} />
              ),
          }))}
        />
      </div>
    </section>
  );
}
