import Image from "next/image";
import Button from "@/components/Button";
import CarouselNav from "@/components/CarouselNav";
import SectionHeading from "@/components/SectionHeading";
import { revealDelay } from "@/lib/reveal";

type Service = {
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
    title: "Jahresabschluss & Buchführung",
    text: ["Präzise, fristgerecht,", "vollständig digital."],
    icon: "/images/services/icon-jahresabschluss.svg",
  },
  {
    kind: "service",
    title: "Holdingmodelle & Strukturen",
    text: ["Steueroptimale Unternehmensstrukturen", "aufbauen und langfristig absichern."],
    icon: "/images/services/icon-holding.svg",
  },
  {
    kind: "photo",
    src: "/images/services/meeting.jpg",
    alt: "Beratungsgespräch: Mandantin und Berater unterzeichnen Unterlagen",
  },
  {
    kind: "photo",
    src: "/images/services/park.jpg",
    alt: "Zwei Unternehmer besprechen sich mit Laptop im Freien",
  },
  {
    kind: "service",
    title: "Steuergestaltung GmbH",
    text: ["Laufende Optimierung und strategische", "Beratung für Kapitalgesellschaften."],
    icon: "/images/services/icon-steuergestaltung.svg",
  },
  {
    kind: "service",
    title: "Unternehmensnachfolge",
    text: ["Strukturiert übergeben,", "Steuerlast minimieren."],
    icon: "/images/services/icon-nachfolge.svg",
  },
  {
    kind: "service",
    title: "Steuerberatung Privatpersonen\u00a0", // trailing space as in Figma (affects centring)
    text: ["Für gut verdienende Gesellschafter,", "Unternehmer und Führungskräfte."],
    icon: "/images/services/icon-privat.svg",
  },
  {
    kind: "service",
    title: "Digitale Prozessoptimierung\u00a0", // trailing space as in Figma (affects centring)
    text: ["— DATEV, Digi-Bel, ortsunabhängige", "Zusammenarbeit."],
    icon: "/images/services/icon-digital.svg",
  },
  {
    kind: "photo",
    src: "/images/services/documents.jpg",
    alt: "Zwei Berater prüfen gemeinsam Dokumente",
  },
];

/** Figma stroke (1px INSIDE, blue 60%→20% to bottom) is the `stroke-gradient-blue` ::before overlay, so padding is the full Figma padding. */
/* Below lg (660 step and phones) the card is identical everywhere: 40×30 padding, 20 gaps, 64 icon ring, 18/22 title;
   icon ring 64 up to 960, 80 from 1180. */
function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="relative flex h-full flex-col items-center justify-center gap-5 bg-linear-to-b from-white to-white/60 px-[30px] py-10 text-center shadow-3 stroke-gradient-blue backdrop-blur-glass xl:gap-6 xl:py-[60px] 2xl:gap-[30px]">
      <span className="grid size-16 shrink-0 place-items-center rounded-pill border border-blue/20 bg-linear-to-b from-blue/10 to-blue/0 bg-origin-border xl:size-20">
        <Image src={service.icon} alt="" width={34} height={34} />
      </span>
      <div className="flex flex-col gap-[10px] leading-[26px]">
        <h3 className="text-[max(18px,round(calc(var(--ts)*24px),1px))] leading-[max(22px,round(calc(var(--ts)*26px),2px))] font-extrabold tracking-[-0.05em] text-dark">{service.title}</h3>
        <p className="tracking-[-0.03em] text-dark/60">
          {service.text[0]}
          {/* Figma keeps a trailing space on the first line, which shifts the centred line by half a space. The manual
              break only from 1536 (full-size cards); narrower cards wrap naturally (a forced break left orphan lines). */}
          <span className="hidden 2xl:inline">{"\u00a0"}</span> <br className="hidden 2xl:inline" />
          {service.text[1]}
        </p>
      </div>
      <Button href="#kontakt" size="sm">
        Mehr erfahren<span className="sr-only">: {service.title}</span>
      </Button>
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

export default function Services() {
  return (
    <section id="leistungen" aria-labelledby="leistungen-title" className="relative">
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
          number="01"
          eyebrow="Leistungen"
          title={
            <>
              Wo wir wirklich <span className="text-blue">gut</span> sind
            </>
          }
          intro={
            <>
              Sechs Kernbereiche für Kapitalgesellschaften und Unternehmer -
              <span className="hidden md:inline">{"\u00a0"}</span> <br className="hidden md:inline" />
              von der Struktur bis zur digitalen Buchführung und betriebswirtschaftlichen Beratung.
            </>
          }
        />

        {/* Phones: a swipeable scroll-snap track (one card per view, edge to edge with the 20px gutter; vertical padding keeps
            the card shadows unclipped) + CarouselNav. From md the 2 / 3 column grid. */}
        <ul
          id="leistungen-cards"
          className="-mx-5 -my-5 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 py-5 [scrollbar-width:none] md:mx-0 md:my-0 md:grid md:snap-none md:grid-cols-2 md:gap-[10px] md:overflow-visible md:p-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden"
        >
          {TILES.map((tile, i) => (
            <li
              key={tile.kind === "service" ? tile.title : tile.src}
              data-reveal={tile.kind === "photo" ? "fade" : "up"}
              style={revealDelay((i % 3) * 100)}
              // below lg the photo tiles are hidden — the six service cards fill 3 rows of 2 / 6 rows of 1
              className={`w-full shrink-0 snap-start md:w-auto ${tile.kind === "photo" ? "max-lg:hidden" : ""}`}
            >
              {tile.kind === "service" ? <ServiceCard service={tile} /> : <PhotoTile photo={tile} />}
            </li>
          ))}
        </ul>
        {/* 20 below the cards (the column gap is 40) */}
        <CarouselNav trackId="leistungen-cards" label="Leistung" className="-mt-5 md:hidden" />
      </div>
    </section>
  );
}
