"use client";

import Image from "next/image";
import Button from "@/components/Button";
import { c, CHANGED, M, R } from "./mark";
import { Fragment, useEffect, useRef, useState, type CSSProperties } from "react";
import { revealDelay } from "@/lib/reveal";
import { Rise, SLIDE_FADE, SLIDE_MOTION, SLIDE_POS, slideState, type SlideState } from "@/components/SlideMotion";

type Specialization = {
  /** page URL slug → /spezialgebiete/<slug>/ */
  slug: string;
  /** slide photo — placeholders from Unsplash (Unsplash License), to be replaced with Magnific stock */
  image: string;
  imageAlt: string;
  title: string;
  text: string;
  points: string[];
  icon: string;
};

/**
 * Figma "services 2" slider (9403:6732); all seven slides from the "all specializations" frame (9403:6328).
 * "\n" marks a manual line break from Figma, applied only on the 1420 step (≥1500px) (see <Lines>).
 */
const ITEMS: Specialization[] = [
  {
    title: c("Einbringung von Einzelunternehmen in Kapitalgesellschaften"),
    text: "Steueroptimierte Begleitung des Rechtsformwechsels vom Einzelunternehmen in eine GmbH — von der Strukturierung bis zur Umsetzung unter Nutzung der Buchwertfortführung.",
    points: [
      "Prüfung der Voraussetzungen für eine Einbringung zu Buchwerten (§ 20 UmwStG)",
      "Erstellung von Einbringungsverträgen und Umwandlungsdokumentation",
      "Steuerliche und handelsrechtliche Begleitung\nder Gründung",
      "Beratung zu Sperrfristen und Nachbehaltensregelungen",
    ],
    icon: "/images/specializations/icon-einbringung.svg", // client: house → taller buildings (sole proprietorship → corporation)
    slug: "einbringung-einzelunternehmen-gmbh",
    image: "/images/specializations/einbringung-gmbh.jpg",
    imageAlt: "Berater erklärt einer Mandantin etwas am Laptop",
  },
  {
    title: c("Einstöckiges GmbH-Holding-Modell"),
    text: "Aufbau einer Holdingstruktur zur steueroptimierten Vereinnahmung von Ausschüttungen und Veräußerungsgewinnen sowie zur Absicherung des Unternehmensvermögens.",
    points: [
      "Konzeption und Errichtung der Holding-GmbH",
      "Nutzung der Beteiligungsprivilegien (§ 8b KStG)",
      "Gestaltung von Gewinnabführungs- und Beherrschungsverträgen",
      "Vorbereitung auf spätere Unternehmensnachfolge oder Exit-Szenarien",
    ],
    icon: "/images/specializations/icon-holding.svg", // client: holding scheme (parent above two subsidiaries)
    slug: "gmbh-holding-modell",
    image: "/images/specializations/gmbh-holding.jpg",
    imageAlt: "Geschäftsführer besprechen sich am runden Tisch",
  },
  {
    title: c("Umstrukturierung einer GmbH\nin ein einstöckiges Holding-Modell (Anteilstausch)"),
    text: "Nachträgliche Errichtung einer Holdingstruktur für eine bestehende GmbH im Wege des steuerneutralen, qualifizierten Anteilstauschs.",
    points: [
      "Steuerneutrale Einbringung der Anteile (§ 21 UmwStG)",
      "Prüfung der Voraussetzungen des qualifizierten Anteilstauschs",
      "Vertragsgestaltung und Abstimmung mit dem Finanzamt",
      "Langfristige Nachfolge- und Vermögensplanung",
    ],
    icon: "/images/specializations/icon-3.svg",
    slug: "umstrukturierung-holding-anteilstausch",
    image: "/images/specializations/umstrukturierung.jpg",
    imageAlt: "Führungskräfte unterzeichnen Unterlagen nach einer Besprechung",
  },
  {
    title: "Steueroptimierte Mitarbeiter-Benefits und Zusatzleistungen\n(insb. für GmbH-Geschäftsführer)",
    text: "Steueroptimierte Gestaltung von Sachbezügen, Zusatzleistungen und Mitarbeiter-Benefits im Bereich der Lohnbuchhaltung.",
    points: [
      "Beratung zu Sachbezugsgrenzen und Pauschalversteuerung (§ 37b EStG)",
      "Gestaltung von Mitarbeiter-Benefit-Programmen",
      "Betriebsveranstaltungen, Geschenke und geldwerte Vorteile",
      "Optimierung im Rahmen der laufenden Lohnabrechnung",
    ],
    icon: "/images/specializations/icon-4.svg",
    slug: "mitarbeiter-benefits",
    image: "/images/specializations/mitarbeiter-benefits.jpg",
    imageAlt: "Geschäftsführer am Schreibtisch, im Hintergrund sein Team",
  },
  {
    title: "Prozessoptimierung in der Finanz- und Lohnbuchhaltung",
    text: c("Digitalisierung und Effizienzsteigerung im Rahmen KI-gesteuerter buchhalterischer Abläufe — von der Belegerfassung bis zur revisionssicheren Ablage."),
    points: [
      "Einführung digitaler Belegerfassung und DATEV-Schnittstellen",
      "Automatisierung wiederkehrender Buchungsvorgänge",
      "Digitale Lohnabrechnungsprozesse und Mitarbeiter-Self-Service",
      "Individuelle Prozessanalyse und Umsetzungsbegleitung",
    ],
    icon: "/images/specializations/icon-5.svg",
    slug: "prozessoptimierung-buchhaltung",
    image: "/images/specializations/prozessoptimierung.jpg",
    imageAlt: "Zwei Mitarbeiter bearbeiten Buchhaltungsunterlagen am Laptop",
  },
  {
    title: c("Optimierung von Erbschaft- und Schenkungsteuer durch Gründung eines Familienpools"),
    text: "Steuerlich und familienrechtlich abgestimmte Gestaltung der Unternehmensnachfolge innerhalb von Familiengesellschaften.",
    points: [
      c("Gestaltung von Gesellschaftsverträgen unterschiedlicher Rechtsformen"),
      c("Übertragung von Gesellschaftsanteilen (unter Nießbrauchsvorbehalt)"),
      c("Nutzung erbschaft- und schenkungsteuerlicher Vergünstigungen"),
      "Abstimmung mit Pflichtteils- und Güterrechtsfragen",
    ],
    icon: "/images/specializations/icon-6.svg",
    slug: "nachfolge-familien-kg",
    image: "/images/specializations/nachfolge-familien-kg.jpg",
    imageAlt: "Familie bespricht die Unternehmensnachfolge mit einer Beraterin",
  },
  {
    title: c("Steuerliche Gestaltung von Erwerbs- und Sanierungsmaßnahmen im Zusammenhang mit Immobilien"),
    text: "Beratung bei Erwerb, Sanierung und Bestandshaltung von Immobilien mit dem Ziel einer steueroptimierten Struktur.",
    points: [
      "Gestaltung von Anschaffungs- vs. Herstellungskosten bei Sanierungen und Erwerb",
      "Nutzung erhöhter Abschreibungen\n(§ 7i, 7h, 7b EStG)",
      "Beratung zur Vermeidung eines gewerblichen Grundstückshandels",
      "Strukturierung des Immobilienerwerbs über Gesellschaften",
      "Erweiterte Gewerbesteuerkürzung bei Vermietung von Immobilien in Kapitalgesellschaften",
    ],
    icon: "/images/specializations/icon-7.svg",
    slug: "immobilien-erwerb-sanierung",
    image: "/images/specializations/immobilien.jpg",
    imageAlt: "Paar prüft mit einer Beraterin die Pläne einer Immobilie",
  },
];

/**
 * Photo with the bottom-left corner cut off (120px), revealing a blue plate behind it. From lg it is as tall as the
 * active slide. All slide photos stack inside the clipped frame; no sideways "page turn" — the outgoing photo fades
 * out, the incoming one rises in like the card's text lines (shared SlideMotion `Rise`) and settles from 110%.
 */
function Visual({ active, prev, dir }: { active: number; prev: number | null; dir: 1 | -1 }) {
  return (
    <div
      className="relative h-[320px] w-full shrink-0 [--cut:120px] lg:h-auto lg:w-[calc(var(--s)*460px)] lg:self-stretch lg:[--cut:calc(var(--s)*120px)]"
      data-reveal="right"
      style={revealDelay(200)}
    >
      <div aria-hidden className="absolute inset-[20px] bg-blue lg:inset-[calc(var(--s)*20px)]" />
      <div
        className="absolute inset-0 grid overflow-hidden [clip-path:polygon(0_0,100%_0,100%_100%,var(--cut)_100%,0_calc(100%_-_var(--cut)))] lg:[clip-path:polygon(0_0,100%_0,100%_calc(100%_-_var(--cut)),calc(100%_-_var(--cut))_100%,0_100%)]"
        data-reveal="curtain"
        style={{ "--dir": dir } as CSSProperties}
      >
        {ITEMS.map((item, i) => {
          const state = slideState(i, active, prev);
          return (
            <div key={item.slug} data-state={state} aria-hidden={state !== "active"} className={`${SLIDE_MOTION} relative ${SLIDE_FADE[state]}`}>
              <Rise i={0} className="absolute inset-0 scale-110 transition-[opacity,translate,scale] duration-[600ms,900ms,1600ms] group-data-[state=active]/slide:scale-100">
                <Image
                  src={item.image}
                  alt={state === "active" ? item.imageAlt : ""}
                  fill
                  sizes="(min-width: 1024px) 460px, 100vw"
                  className="object-cover"
                />
              </Rise>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** Renders Figma's manual line breaks ("\n") as <br> on the 1420 step (≥1500px, wide cards like Figma); below that the text wraps naturally. */
function Lines({ text }: { text: string }) {
  const red = CHANGED.has(text);
  return text.split("\n").map((line, i) => (
    <Fragment key={i}>
      {i > 0 && <br className="hidden 2xl:inline" />}
      {i > 0 && " "}
      {red ? <span className="text-red">{line}</span> : line}
    </Fragment>
  ));
}

function Slide({ item, index, state }: { item: Specialization; index: number; state: SlideState }) {
  const active = state === "active";
  return (
    <div
      role="group"
      aria-roledescription="Folie"
      aria-label={`${index + 1} von ${ITEMS.length}: ${item.title.replace("\n", " ")}`}
      aria-hidden={!active}
      inert={!active}
      data-state={state}
      className={`${SLIDE_MOTION} relative flex flex-col items-center gap-[30px] self-start bg-linear-to-b from-white to-white/60 p-[30px] shadow-3 stroke-gradient-blue backdrop-blur-glass sm:flex-row sm:items-start lg:gap-5 xl:gap-6 2xl:gap-[30px] ${SLIDE_POS[state]}`}
    >
      <Rise i={0} className="shrink-0">
        <span className="grid size-16 place-items-center rounded-full border border-blue/20 bg-linear-to-b from-blue/10 to-blue/0 bg-origin-border xl:size-20">
          <Image src={item.icon} alt="" width={34} height={34} />
        </span>
      </Rise>
      <div className="flex min-w-0 flex-1 flex-col items-center gap-5 text-center sm:items-start sm:text-left">
        <Rise i={1} className="flex flex-col gap-[10px]">
          <h3 className="text-[max(18px,round(calc(var(--ts)*22px),1px))] leading-[max(24px,round(calc(var(--ts)*30px),2px))] font-extrabold tracking-[-0.05em]">
            <Lines text={item.title} />
          </h3>
          <p className="text-body leading-[26px] tracking-[-0.03em] text-dark/60"><M t={item.text} /></p>
        </Rise>
        {/* phones: icon, title, text and button are centred; the dash list stays left-aligned (centred as a block) */}
        <Rise i={2}>
        <ul className="flex flex-col text-left">
          {item.points.map((point) => (
            <li key={point} className="flex gap-[10px] text-[14px] leading-[22px] tracking-[-0.03em]">
              <span aria-hidden className="mt-[10.25px] h-[1.5px] w-3 shrink-0 bg-red" />
              <span>
                <Lines text={point} />
              </span>
            </li>
          ))}
        </ul>
        </Rise>
        <Rise i={3}>
          {/* client's pick: no specialization pages — the button asks for advice (scrolls to the contact form) */}
          <Button href="#kontakt" size="sm">
            <span className="bg-white px-1 text-red">Beratung anfragen</span>
            <span className="sr-only">: {item.title.replace("\n", " ")}</span>
          </Button>
        </Rise>
      </div>
    </div>
  );
}

function NavButton({ dir, onClick }: { dir: "prev" | "next"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === "prev" ? "Vorheriges Spezialgebiet" : "Nächstes Spezialgebiet"}
      aria-controls="spezialgebiete-slides"
      className="flex h-[44px] w-[64px] items-center justify-center rounded-pill bg-blue shadow-button-inset transition-[background-color,box-shadow] hover:bg-red-dark hover:shadow-button-inset-hover"
    >
      <Image src={`/images/specializations/arrow-${dir}.svg`} alt="" width={15.8107} height={14.3536} />
    </button>
  );
}

/**
 * `nextLight`: the next section is light too (sub-pages) — bottom padding 60 instead of 120, so the gap stays 120 like
 * between the homepage's light sections (on the homepage the dark About block follows: 120).
 */
export default function Specializations({ nextLight = false }: { nextLight?: boolean } = {}) {
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [dir, setDir] = useState<1 | -1>(1);
  const touchX = useRef<number | null>(null);
  const slidesRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number>();

  // Track the active slide's height (also on resize / font load) so the navigation sits right below it.
  useEffect(() => {
    const slide = slidesRef.current?.children[active];
    if (!(slide instanceof HTMLElement)) return;
    const update = () => setHeight(slide.offsetHeight);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(slide);
    return () => ro.disconnect();
  }, [active]);
  const count = ITEMS.length;
  const go = (i: number, direction?: 1 | -1) => {
    const next = (i + count) % count;
    if (next === active) return;
    setDir(direction ?? (i > active ? 1 : -1));
    setPrev(active);
    setActive(next);
  };

  return (
    <section id="spezialgebiete" aria-labelledby="spezialgebiete-title" className={`overflow-x-clip pt-[calc(var(--vs)*120px)] ${nextLight ? "pb-[calc(var(--vs)*60px)]" : "pb-[calc(var(--vs)*120px)]"}`}>
      <div className="container-site">
        <div className="relative md:px-10 md:pb-10 lg:px-20 lg:pb-20 xl:px-[100px] xl:pb-[100px]">
          {/* Frame (Figma "border"): blue 1px sides + bottom from the title's midline (half the h3-lg line-height). The top
              edge is drawn by the title itself (::before/::after) so it always reaches the text, 47px (scaled) short of it,
              and is clipped at the frame edges by the heading row below (it spans the frame width: negative margins). */}
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[calc(var(--text-h3-lg--line-height)/2)] bottom-0 hidden md:block">
            <span className="absolute inset-y-0 left-0 w-px bg-blue" />
            <span className="absolute inset-y-0 right-0 w-px bg-blue" />
            <span className="absolute inset-x-0 bottom-0 h-px bg-blue" />
          </div>

          <div className="overflow-x-clip md:-mx-10 md:px-10 lg:-mx-20 lg:px-20 xl:-mx-[100px] xl:px-[100px]">
            <div className="mx-auto flex max-w-[780px] flex-col items-center gap-[10px] text-center">
              <h2
                id="spezialgebiete-title"
                className="relative font-display text-h3-lg font-bold uppercase md:before:absolute md:before:top-1/2 md:before:right-full md:before:mr-[calc(var(--ts)*47px)] md:before:h-px md:before:w-screen md:before:bg-blue md:after:absolute md:after:top-1/2 md:after:left-full md:after:ml-[calc(var(--ts)*47px)] md:after:h-px md:after:w-screen md:after:bg-blue"
              >
                {/* reveal on the text only, so the frame's top edge stays put */}
                <span className="inline-block" data-reveal>
                  <span className="text-blue">Spezialgebiete</span> &amp; Gestaltungsberatung
                </span>
              </h2>
              <p className="text-lead tracking-[-0.03em] text-dark/80 max-xl:text-[16px] max-xl:leading-[24px]" data-reveal style={revealDelay(100)}>
                <R>Spezielle Themenbereiche unserer innovativen Gestaltungsberatung.</R>
              </p>
            </div>
          </div>

          <div
            className="mt-(--hg) flex flex-col gap-5 md:gap-[30px] xl:gap-10"
            role="region"
            aria-roledescription="Karussell"
            aria-label="Spezialgebiete"
            onTouchStart={(e) => {
              touchX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              touchX.current = null;
              if (Math.abs(dx) > 50) go(active + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
            }}
          >
            {/* v3.1 (proposal): text left, photo right from lg (the cut corner mirrored to the outer bottom right); phones keep photo → text */}
            <div className="flex flex-col gap-[10px] lg:flex-row-reverse lg:items-stretch">
              <Visual active={active} prev={prev} dir={dir} />
              {/* All slides share one grid cell; the wrapper animates to the active card's height
                  (Figma: card 1 = 378px, flush with the photo). Without JS it keeps the tallest card's height. Below lg (column
                  flex) `flex-none` + `min-h-0` let that height win over the tallest hidden slide, so the controls stay 40 below. */}
              <div className="min-h-0 min-w-0 flex-1 transition-[height] duration-700 ease-out-soft max-lg:flex-none" style={{ height }}>
                <div
                  id="spezialgebiete-slides"
                  aria-live="polite"
                  className="grid"
                  style={{ ...revealDelay(300), "--dir": dir } as CSSProperties}
                  ref={slidesRef}
                  data-reveal="left"
                >
                  {ITEMS.map((item, i) => (
                    <Slide
                      key={item.title}
                      item={item}
                      index={i}
                      state={slideState(i, active, prev)}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* reveal on each control, not on this row: a fading ancestor would switch the dots' backdrop blur off
                (the dots themselves "pop" — scale only, no opacity) */}
            <div className="flex items-center justify-center gap-6 sm:gap-10">
              <span className="flex" data-reveal="fade" style={revealDelay(400)}>
                <NavButton dir="prev" onClick={() => go(active - 1, -1)} />
              </span>
              <div className="flex items-center gap-[10px]">
                {ITEMS.map((item, i) => (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => go(i)}
                    aria-label={`Spezialgebiet ${i + 1}: ${item.title.replace("\n", " ")}`}
                    aria-current={i === active ? "true" : undefined}
                    aria-controls="spezialgebiete-slides"
                    className="group py-3"
                    data-reveal="pop"
                    style={revealDelay(400)}
                  >
                    <span
                      className={`block h-2 rounded-[8px] transition-all duration-300 ${
                        i === active ? "w-6 bg-red" : "w-2 bg-dark/10 backdrop-blur-glass group-hover:bg-dark/30"
                      }`}
                    />
                  </button>
                ))}
              </div>
              <span className="flex" data-reveal="fade" style={revealDelay(400)}>
                <NavButton dir="next" onClick={() => go(active + 1, 1)} />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
