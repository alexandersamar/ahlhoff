import Image from "next/image";
import AboutHistory, { type Milestone } from "@/components/AboutHistory";
import SectionHeading from "@/components/SectionHeading";
import { revealDelay } from "@/lib/reveal";

const FACTS = [
  { title: "Berlin-Charlottenburg", text: "Standort" },
  { title: "Deutschlandweit", text: "Tätigkeit" },
];

const MILESTONES: Milestone[] = [
  {
    year: "1981",
    label: "Gründung in Berlin",
    text: "Gründung der Kanzlei mit Fokus auf Steuerberatung für kleine und mittelständische Unternehmen in Berlin.",
    image: "/images/about/history-1981.jpg",
  },
  {
    year: "1996",
    label: "Internationales Steuerrecht",
    text: "Erweiterung des Leistungsportfolios um internationale Steuerplanung und grenzüberschreitende Unternehmensberatung.",
    image: "/images/about/history-1996.jpg",
  },
  {
    year: "2005",
    label: "Wirtschaftsprüfung",
    text: "Aufnahme der Wirtschaftsprüfung und Einführung ganzheitlicher Beratungskonzepte für Mandanten jeder Größe.",
    image: "/images/about/history-2005.jpg",
  },
  {
    year: "2015",
    label: "Digitale Transformation",
    text: "Einführung digitaler Buchhaltungsprozesse und cloudbasierter Lösungen für eine effiziente Mandantenbetreuung.",
    image: "/images/about/history-2015.jpg",
  },
  {
    year: "2023",
    label: "Über 500 Mandanten",
    text: "Heute betreuen wir über 500 Mandanten europaweit — mit einem Team aus 40 Steuerexperten und Beratern.",
    image: "/images/about/history-2023.jpg",
  },
];

const STATS = [
  { value: "45+", label: "Jahre Kanzleierfahrung" },
  { value: "400+", label: "Mandanten" },
  { value: "7", label: "qualifizierte Mitarbeiter" },
  { value: "1", label: "direkter Ansprechpartner" },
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
function Portrait() {
  return (
    <div className="relative aspect-[720/590] w-full" data-reveal="fade">
      <Image
        src="/images/about/img-border.svg"
        alt=""
        width={720}
        height={450}
        className="absolute top-[3.39%] left-0 h-[76.271%] w-full"
      />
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
            alt="Karsten Ahlhoff und Dr. Lars Hemling"
            fill
            sizes="(min-width: 1024px) 900px, 130vw"
          />
        </div>
      </div>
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

export default function About() {
  return (
    <section id="ueber-uns" className="relative overflow-hidden bg-dark" aria-labelledby="about-title" data-header-dark>
      <Background />

      {/* Desktop sizes scale with the stepped container (--s = container / 1420, see globals.css): 1420 → 1180 → 960 */}
      <div className="container-site relative flex flex-col gap-20 py-20 lg:gap-[calc(var(--s)*60px)] lg:pt-[calc(var(--s)*100px)] lg:pb-[calc(var(--s)*120px)]">
        {/* Intro: photo + text */}
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,720fr)_minmax(0,600fr)] lg:gap-[calc(var(--s)*100px)]">
          <div className="mx-auto w-full max-w-[720px]">
            <Portrait />
          </div>
          <div className="flex flex-col gap-10 lg:gap-[calc(var(--s)*40px)] lg:pt-[calc(var(--s)*20px)]">
            <SectionHeading
              id="about-title"
              number="02"
              eyebrow="Über uns"
              tone="dark"
              align="left"
              title={
                <>
                  Kontinuität trifft <span className="text-blue-light-new">Neuanfang</span>
                </>
              }
            />
            <p className="text-lead font-light tracking-[-0.03em] text-white/80" data-reveal style={revealDelay(200)}>
              Seit über 40 Jahren beraten wir Unternehmen im Herzen Berlins. Mit Karsten Ahlhoff und Dr. Lars
              Hemling startet die Dr. Ahlhoff GmbH in eine neue Phase: mehr Fokus auf strategische
              Steuergestaltung, digitale Prozesse und bundesweite Beratung - bei gleichbleibender Verlässlichkeit
              und persönlicher Betreuung.
            </p>
            {/* reveal on the blurred boxes themselves: a fading ancestor would be a "backdrop root" and the blur would
                only switch on after the animation */}
            <ul className="flex flex-wrap gap-[10px] lg:gap-[calc(var(--s)*10px)]">
              {FACTS.map((fact, i) => (
                <li
                  key={fact.title}
                  className={`flex min-w-[200px] flex-1 flex-col gap-1 px-[29px] py-[19px] lg:min-w-[calc(var(--s)*200px)] lg:px-[calc(var(--s)*30px-1px)] lg:py-[calc(var(--s)*20px-1px)] ${CARD} ${FACT_STROKE}`}
                  data-reveal
                  style={revealDelay(300 + i * 100)}
                >
                  <span className="text-h4 leading-[26px] font-extrabold text-blue-light-new md:text-[length:max(17px,round(calc(var(--ts)*24px),1px))] md:leading-[max(22px,round(calc(var(--ts)*26px),2px))]">{fact.title}</span>
                  <span className="leading-[26px] tracking-[-0.03em] text-white/60">{fact.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* History timeline */}
        <div className="flex flex-col gap-10 lg:gap-[calc(var(--s)*60px)]" aria-labelledby="about-history-title" role="group">
          <SubTitle semibold id="about-history-title" accent="Über 45 Jahre" rest="Erfahrung in der Steuerberatung" />
          {/* no reveal wrapper here — AboutHistory reveals its parts itself so the dots' / card's blur works at once */}
          <div>
            <AboutHistory items={MILESTONES} />
          </div>
        </div>

        {/* Numbers */}
        <div className="flex flex-col gap-10 lg:mt-[calc(var(--s)*60px)] lg:gap-[calc(var(--s)*60px)]" aria-labelledby="about-numbers-title" role="group">
          <SubTitle id="about-numbers-title" accent="Zahlen," rest="die für sich sprechen" />
          <ul className="grid grid-cols-1 gap-[10px] min-[420px]:grid-cols-2 lg:grid-cols-4 lg:gap-[calc(var(--s)*10px)]">
            {STATS.map((stat, i) => (
              <li
                key={stat.label}
                className={`flex flex-col gap-1 px-[29px] py-[19px] text-center shadow-3 lg:px-[calc(var(--s)*30px-1px)] lg:py-[calc(var(--s)*20px-1px)] ${CARD} ${STAT_STROKE}`}
                data-reveal
                style={revealDelay(100 + i * 100)}
              >
                <span className="text-stat font-bold text-blue-light-new">{stat.value}</span>
                <span className="leading-[26px] tracking-[-0.03em] text-white/60">{stat.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
