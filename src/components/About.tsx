import Image from "next/image";
import Button from "@/components/Button";
import CornerFrame from "@/components/CornerFrame";
import AboutHistory, { type Milestone } from "@/components/AboutHistory";
import HistoryZigzag from "@/components/HistoryZigzag";
import SectionHeading from "@/components/SectionHeading";
import type { Locale } from "@/lib/i18n";
import { revealDelay } from "@/lib/reveal";

const FACTS = [
  { title: "Berlin-Charlottenburg", text: "Standort" },
  { title: "Deutschlandweit", text: "Tätigkeit" },
];

export const MILESTONES: Milestone[] = [
  {
    year: "1981",
    label: "Gründung in Berlin",
    text: "Gründung der Steuerberatungsgesellschaft mit Fokus auf Steuerberatung für mittelständische Unternehmen in Berlin.",
    image: "/images/about/history-1981.jpg",
  },
  {
    year: "1996",
    label: "Internationales Steuerrecht",
    text: "Erweiterung des Leistungsportfolios um internationale Steuerplanung und grenzüberschreitende Steuerberatung.",
    image: "/images/about/history-1996.jpg",
  },
  {
    year: "2015",
    label: "Digitale Transformation",
    text: "Einführung digitaler Buchhaltungsprozesse und cloudbasierter Lösungen für eine effiziente Mandantenbetreuung.",
    image: "/images/about/history-2015.jpg",
  },
  {
    // figures from the client's v3.1 texts (500 Mandanten, 15 Mitarbeiter)
    year: "2023",
    label: "Über 500 Mandanten",
    text: "Heute betreuen wir über 500 Mandanten deutschlandweit — mit einem Team aus 15 Steuerexperten und Beratern.",
    image: "/images/about/history-2026.jpg",
  },
];

export const STATS = [
  { value: "40+", label: "Jahre Kanzleierfahrung" },
  { value: "500+", label: "Mandanten" },
  { value: "15", label: "qualifizierte Mitarbeiter" },
];

const FACTS_EN = [
  { title: "Berlin-Charlottenburg", text: "Location" },
  { title: "Across Germany", text: "Activity" },
];

export const MILESTONES_EN: Milestone[] = [
  {
    year: "1981",
    label: "Founded in Berlin",
    text: "Foundation of the tax consultancy, focusing on tax advice for medium-sized businesses in Berlin.",
    image: "/images/about/history-1981.jpg",
  },
  {
    year: "1996",
    label: "International tax law",
    text: "Expansion of our services to include international tax planning and cross-border tax advice.",
    image: "/images/about/history-1996.jpg",
  },
  {
    year: "2015",
    label: "Digital transformation",
    text: "Introduction of digital accounting processes and cloud-based solutions for efficient client service.",
    image: "/images/about/history-2015.jpg",
  },
  {
    year: "2023",
    label: "Over 500 clients",
    text: "Today we serve more than 500 clients across Germany — with a team of 15 tax experts and advisers.",
    image: "/images/about/history-2026.jpg",
  },
];

export const STATS_EN = [
  { value: "40+", label: "years of experience" },
  { value: "500+", label: "clients" },
  { value: "15", label: "qualified staff" },
];

/**
 * Glass cards for facts and stats (Figma: fill blue-light-new 5%, background blur 30 → 15px,
 * 1px INSIDE stroke as a horizontal gradient 40% → 0% at 50% → 40%). No radius, so the stroke is a
 * `border-image` painted over the fill, like Figma's inside stroke; paddings are 1px less than in Figma.
 * Fact stroke fades to white@0, stat stroke to blue-light-new@0 (Figma values).
 */
const CARD = "border bg-blue-light-new/5 bg-origin-border backdrop-blur-glass";
const FACT_STROKE =
  "[border-image:linear-gradient(to_right,color-mix(in_srgb,var(--color-blue-light-new)_40%,transparent),color-mix(in_srgb,var(--color-white)_0%,transparent)_50%,color-mix(in_srgb,var(--color-blue-light-new)_40%,transparent))_1]";
const STAT_STROKE =
  "[border-image:linear-gradient(to_right,color-mix(in_srgb,var(--color-blue-light-new)_40%,transparent),color-mix(in_srgb,var(--color-blue-light-new)_0%,transparent)_50%,color-mix(in_srgb,var(--color-blue-light-new)_40%,transparent))_1]";

function Background() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* blurred office photo, 20% */}
      <div className="absolute inset-0 opacity-20">
        <Image src="/images/about/bg.jpg" alt="" fill sizes="100vw" className="object-cover" />
      </div>
      {/* top fade */}
      <div className="absolute inset-x-0 top-0 h-[300px] lg:h-[calc(var(--s)*300px)] bg-linear-to-b from-dark to-dark/0" />
      <div className="absolute inset-0 bg-dark/60" />
      {/* "shine" light spots (Figma blur 500 ≈ CSS blur 250px); on the desktop steps size, offsets and blur scale with --s */}
      <div className="absolute top-[10px] left-[52%] size-[800px] rounded-full bg-dark opacity-80 blur-[250px] lg:top-[calc(var(--s)*10px)] lg:size-[calc(var(--s)*800px)] lg:blur-[calc(var(--s)*250px)]" />
      <div className="absolute -bottom-[220px] left-[38.5%] size-[800px] rounded-full bg-dark opacity-80 blur-[250px] lg:-bottom-[calc(var(--s)*220px)] lg:size-[calc(var(--s)*800px)] lg:blur-[calc(var(--s)*250px)]" />
      <div className="absolute -top-[320px] -left-[320px] size-[800px] rounded-full bg-blue-light-new opacity-60 blur-[250px] lg:-top-[calc(var(--s)*320px)] lg:-left-[calc(var(--s)*320px)] lg:size-[calc(var(--s)*800px)] lg:blur-[calc(var(--s)*250px)]" />
      <div className="absolute top-[752px] left-[58.85%] size-[800px] rounded-full bg-blue-light-new opacity-40 blur-[250px] lg:top-[calc(var(--s)*752px)] lg:size-[calc(var(--s)*800px)] lg:blur-[calc(var(--s)*250px)]" />
      {/* diagonal light beam; svg includes 100px filter padding on every side */}
      <Image
        src="/images/about/shine.svg"
        alt=""
        width={2120}
        height={996}
        className="absolute -top-[100px] -left-[100px] h-[996px] w-[calc(100%+200px)] max-w-none lg:-top-[calc(var(--s)*100px)] lg:-left-[calc(var(--s)*100px)] lg:h-[calc(var(--s)*996px)] lg:w-[calc(100%+var(--s)*200px)]"
      />
    </div>
  );
}

/** Photo composition: corner frame + office photo + partners cut-out. Box ratio 720×590 (Figma). */
function Portrait({ locale }: { locale: Locale }) {
  return (
    <div className="relative aspect-[720/590] w-full" data-reveal="fade">
      <CornerFrame className="absolute top-[3.39%] left-0 h-[76.271%] w-full" color="border-blue-light-new" />
      {/* office photo, cropped (680×410) */}
      <div className="absolute top-[6.78%] left-[2.778%] h-[69.492%] w-[94.444%] overflow-hidden">
        <div className="absolute top-[-46.2%] left-[-19.24%] h-[266.14%] w-[129.28%]">
          <Image src="/images/about/office.jpg" alt="" fill sizes="(min-width: 1024px) 900px, 120vw" />
        </div>
      </div>
      {/* partners cut-out (640×590), bottom 20% fades out */}
      <div className="absolute top-0 left-[5.556%] h-full w-[88.889%] overflow-hidden [mask-image:linear-gradient(to_bottom,black_80%,transparent)]">
        <div className="absolute top-[-25.32%] left-[-23.57%] h-[184.95%] w-[137.36%]">
          <Image
            src="/images/about/team.png"
            alt={locale === "en" ? "Karsten Ahlhoff and Dr. Lars Hemling" : "Karsten Ahlhoff und Dr. Lars Hemling"}
            fill
            sizes="(min-width: 1024px) 900px, 130vw"
          />
        </div>
      </div>
    </div>
  );
}

/**
 * Desktop photo composition (Figma 9403:6721): frame + office photo as tall as the text column (they share grid row 1;
 * the frame starts at the text's top, 20 below the column top); the partners cut-out runs from 20 above the frame to
 * 120 below it. Subgrid rows; fades in as one group (no double transparency).
 */
function DesktopPortrait({ locale }: { locale: Locale }) {
  return (
    <div
      className="hidden lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:grid lg:grid-rows-subgrid lg:self-stretch"
      data-reveal="fade-group"
    >
      <div className="relative col-start-1 row-start-1 mt-[calc(var(--s)*20px)] self-stretch">
        <CornerFrame className="absolute inset-0" color="border-blue-light-new" />
        {/* office photo 20 inside the frame; Figma crop (879×1091 image at −131/−189 of the 680×410 box), anchored top */}
        <div className="absolute inset-[calc(var(--s)*20px)] overflow-hidden">
          <div className="absolute top-[calc(var(--s)*-189.42px)] left-[calc(var(--s)*-130.83px)] h-[calc(var(--s)*1091.17px)] w-[calc(var(--s)*879.1px)]">
            <Image src="/images/about/office.jpg" alt="" fill sizes="900px" />
          </div>
        </div>
        {/* partners cut-out: Figma 640 wide, from 20 above the frame to 120 below it (bottom 20% fades out); the image
            (879×1091 at −151/−149) is anchored to the top, so a taller frame only shows more of it */}
        <div className="absolute top-[calc(var(--s)*-20px)] bottom-[calc(var(--s)*-120px)] left-[calc(var(--s)*40px)] w-[calc(var(--s)*640px)] overflow-hidden [mask-image:linear-gradient(to_bottom,black_80%,transparent)]">
          <div className="absolute top-[calc(var(--s)*-149.39px)] left-[calc(var(--s)*-150.85px)] h-[calc(var(--s)*1091.21px)] w-[calc(var(--s)*879.1px)]">
            <Image src="/images/about/team.png" alt={locale === "en" ? "Karsten Ahlhoff and Dr. Lars Hemling" : "Karsten Ahlhoff und Dr. Lars Hemling"} fill sizes="900px" />
          </div>
        </div>
      </div>
      {/* row 2 keeps room for the cut-out's 120 (scaled) below the frame */}
      <div className="col-start-1 row-start-2 h-[calc(var(--s)*120px)]" />
    </div>
  );
}

function SubTitle({ id, accent, rest, semibold }: { id: string; accent: string; rest: string; semibold?: boolean }) {
  return (
    <h3 id={id} className={`text-center font-display text-h3-lg text-white uppercase ${semibold ? "font-semibold" : "font-bold"}`} data-reveal>
      <span className="text-blue-light-new">{accent}</span> {rest}
    </h3>
  );
}

/**
 * `number`: eyebrow number ("02" on the homepage); `null` hides it (sub-pages). `intro={false}` (Über uns, client's pick):
 * no photo / text / facts intro (all of it is on that page already) — the block starts with the history under a regular
 * section heading, shown as the zigzag timeline (HistoryZigzag) instead of the slider.
 */
export default function About({
  number = "02",
  intro = true,
  locale = "de",
}: { number?: string | null; intro?: boolean; locale?: Locale } = {}) {
  const en = locale === "en";
  const milestones = en ? MILESTONES_EN : MILESTONES;
  const facts = en ? FACTS_EN : FACTS;
  const stats = en ? STATS_EN : STATS;
  return (
    <section id="ueber-uns" className="relative overflow-hidden bg-dark" aria-labelledby="about-title" data-header-dark>
      <Background />

      {/* Desktop sizes scale with the stepped container (--s = container / 1420, see globals.css): 1420 → 1180 → 960 */}
      <div className="container-site relative flex flex-col gap-(--hg) pt-[calc(var(--vs)*100px)] pb-[calc(var(--vs)*120px)]">
        {/* Intro: photo + text */}
        {/* Desktop: photo column 720 (scaled), photo → text 40 / 60 / 100 (960 / 1180 / 1420) like the hero; row 1 = the
            text (its height drives the frame), row 2 only takes what the partners cut-out needs beyond it */}
        {intro && (
        <div className="grid items-start gap-10 lg:grid-cols-[calc(var(--s)*720px)_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:gap-x-10 lg:gap-y-0 xl:gap-x-[60px] 2xl:gap-x-[100px]">
          {/* below lg: text first, photo under it */}
          <div className="order-2 mx-auto w-full max-w-[720px] lg:hidden">
            <Portrait locale={locale} />
          </div>
          <DesktopPortrait locale={locale} />
          {/* client's pick: heading → text 40 / 30 / 30 / 10 (1420 / 1180 / 960 / below), text → facts 40 / 30 / 30 / 40 */}
          <div className="flex flex-col gap-10 lg:col-start-2 lg:row-start-1 lg:gap-[30px] lg:pt-[calc(var(--s)*20px)] 2xl:gap-10">
            <div className="flex flex-col gap-[10px] lg:gap-[30px] 2xl:gap-10">
              <SectionHeading
                id="about-title"
                number={number ?? undefined}
                eyebrow={en ? "About us" : "Über uns"}
                tone="dark"
                align="lg-left"
                // v3.1: "Kontinuität trifft Neuanfang" deleted by the client → "Tradition trifft Zukunft" (from the text:
                // traditionell zuverlässig + innovativ, zukunftsorientiert)
                title={
                  en ? (
                    <>
                      Tradition meets <span className="text-blue-light-new">future</span>
                    </>
                  ) : (
                    <>
                      Tradition trifft <span className="text-blue-light-new">Zukunft</span>
                    </>
                  )
                }
              />
              <p className={`text-center text-lead font-light tracking-[-0.03em] text-white/80 max-xl:text-[16px] max-xl:leading-[24px] lg:text-left`} data-reveal style={revealDelay(200)}>
                {en
                  ? "For over 40 years, we have advised businesses and private individuals across Germany as a medium-sized tax consultancy. Our founder Dr. Hans-Jürgen Ahlhoff and our advisers Karsten Ahlhoff and Dr. Lars Hemling stand for reliable, highly qualified tax advice with a long tradition. Our focus is innovative, forward-looking tax planning and legal certainty for our clients."
                  : "Seit über 40 Jahren beraten wir als mittelständische Steuerberatungsgesellschaft bundesweit Unternehmen und Privatpersonen. Der Unternehmensgründer Dr. Hans-Jürgen Ahlhoff und die Berater Karsten Ahlhoff und Dr. Lars Hemling stehen für traditionell zuverlässige und qualifizierte Steuerberatung. Unser Schwerpunkt ist die innovative, zukunftsorientierte Steuerplanung und die Gewährleistung der Rechtssicherheit unserer Mandanten."}
              </p>
            </div>
            {/* reveal on the blurred boxes themselves: a fading ancestor would be a "backdrop root" and the blur would
                only switch on after the animation */}
            <ul className="flex flex-wrap gap-[10px] max-md:flex-col">
              {facts.map((fact, i) => (
                <li
                  key={fact.title}
                  className={`flex min-w-[200px] flex-1 flex-col gap-1 text-center lg:text-left px-[19px] py-[15px] md:max-lg:py-[19px] lg:min-w-[calc(var(--s)*200px)] xl:px-[29px] xl:py-[19px] ${CARD} ${FACT_STROKE}`}
                  data-reveal
                  style={revealDelay(300 + i * 100)}
                >
                  <span className="text-[20px] leading-[22px] font-extrabold tracking-[-0.05em] text-blue-light-new 2xl:text-[24px] 2xl:leading-[26px]">{fact.title}</span>
                  <span className="leading-[26px] tracking-[-0.03em] text-white/60">{fact.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        )}

        {/* History timeline */}
        <div className="flex flex-col gap-(--hg)" aria-labelledby={intro ? "about-history-title" : "about-title"} role="group">
          {intro ? (
            <SubTitle semibold id="about-history-title" accent={en ? "Over 40 years" : "Über 40 Jahre"} rest={en ? "of experience in tax advice" : "Erfahrung in der Steuerberatung"} />
          ) : (
            <SectionHeading
              id="about-title"
              eyebrow={en ? "Our history" : "Unsere Geschichte"}
              tone="dark"
              title={
                <>
                  <span className="text-blue-light-new">{en ? "Over 40 years" : "Über 40 Jahre"}</span> {en ? "of experience" : "Erfahrung"}
                </>
              }
            />
          )}
          {/* no reveal wrapper here — AboutHistory reveals its parts itself so the dots' / card's blur works at once */}
          <div>
            {intro ? (
              <AboutHistory items={milestones} />
            ) : (
              <>
                {/* Über uns: the zigzag from md; phones keep the homepage slider (client's pick — the stacked cards made the page too long) */}
                <div className="flex flex-col items-center gap-10 md:hidden">
                  <div className="w-full">
                    <AboutHistory items={milestones} />
                  </div>
                  <div data-reveal>
                    <Button href="#kontakt">{en ? "Book a consultation" : "Erstgespräch vereinbaren"}</Button>
                  </div>
                </div>
                <div className="max-md:hidden">
                  <HistoryZigzag items={milestones} locale={locale} />
                </div>
              </>
            )}
          </div>
        </div>

        {/* Numbers */}
        <div className="mt-[calc(var(--vs)*60px)] flex flex-col gap-(--hg)" aria-labelledby="about-numbers-title" role="group">
          <SubTitle id="about-numbers-title" accent={en ? "Figures" : "Zahlen,"} rest={en ? "that speak for themselves" : "die für sich sprechen"} />
          <ul className="grid grid-cols-1 gap-[10px] md:grid-cols-3">
            {stats.map((stat, i) => (
              <li
                key={stat.label}
                className={`flex flex-col gap-1 px-[19px] py-[15px] text-center shadow-3 xl:py-[19px] 2xl:px-[29px] ${CARD} ${STAT_STROKE}`}
                data-reveal
                style={revealDelay(100 + i * 100)}
              >
                <span className="text-stat font-bold text-blue-light-new">{stat.value}</span>
                <span className="leading-[22px] tracking-[-0.03em] text-white/60">{stat.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
