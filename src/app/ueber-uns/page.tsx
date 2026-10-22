import type { Metadata } from "next";
import Image from "next/image";
import About from "@/components/About";
import Button from "@/components/Button";
import Contact from "@/components/Contact";
import CornerFrame from "@/components/CornerFrame";
import Hero from "@/components/Hero";
import PageShell from "@/components/PageShell";
import SectionHeading from "@/components/SectionHeading";
import Team from "@/components/Team";
import { revealDelay } from "@/lib/reveal";
import { CARD, HERO_BUTTON, HERO_BUTTON_OUTLINE } from "@/lib/styles";

export const metadata: Metadata = {
  title: "Über uns – Dr. Ahlhoff GmbH Steuerberatung Berlin",
  description:
    "Seit 1981 berät die Dr. Ahlhoff GmbH in Berlin-Charlottenburg mittelständische Unternehmen, Freiberufler und Privatpersonen — persönlich, digital und zukunftsorientiert.",
};

/* TODO (client): the personal address is drafted for the new site — to be confirmed by Karsten Ahlhoff. */

/** Values from the current site (Philosophie, Digitalisierung, Vertrauen, Team). */
const VALUES = [
  {
    title: "Vorausschauend beraten",
    text: "Wir denken über die Deklarationspflichten hinaus: Auf Basis Ihrer Zahlen entwickeln wir individuelle Strategien, die Ihre Steuerlast dauerhaft senken.",
  },
  {
    title: "Digital aus Überzeugung",
    text: "Digitalisierung ist unser Anspruch — und Ihre Chance. DATEV Unternehmen online, DIGI-BEL und Videoberatung machen die Zusammenarbeit schnell und ortsunabhängig.",
  },
  {
    title: "Vertrauen auf Dauer",
    text: "Kompetente Beratung von Anfang an vermeidet Fallstricke. Vertrauen wächst über Jahre — unsere Mandantenfluktuation ist entsprechend gering.",
  },
  {
    title: "Mehrsprachig und weitergebildet",
    text: "Monatliche Inhouse-Seminare halten unser Team auf dem neuesten Stand. Wir beraten auf Deutsch, Englisch, Türkisch und Chinesisch.",
  },
];


export default function UeberUnsPage() {
  return (
    <PageShell>
      {/* client's pick: the homepage first screen 1:1 (layout, sizes), with the About block's photo pair as placed in Figma */}
      <Hero
        chip={<span>Über uns</span>}
        title={
          <>
            Seit 1981 <br />
            <span className="text-blue">an Ihrer Seite</span>
          </>
        }
        // client's pick (F1): facts about the firm instead of the homepage's facts — verified: Kammer + HRB (Impressum),
        // DATEV Unternehmen online + languages (old site); icons from the client (images/ueber-uns/icon-*.svg)
        photos="about"
        info={[
          { title: "Steuerberaterkammer", text: "Berlin", icon: "/images/ueber-uns/icon-kammer.svg" },
          { title: "HRB 10855", text: "AG Charlottenburg", icon: "/images/ueber-uns/icon-register.svg" },
          { title: "DATEV online", text: "Belege digital", icon: "/images/ueber-uns/icon-cloud.svg" },
          { title: "4 Sprachen", text: "DE · EN · TR · ZH", icon: "/images/ueber-uns/icon-languages.svg" },
        ]}
        intro="Die Dr. Ahlhoff GmbH ist eine mittelständische Steuerberatungsgesellschaft in Berlin-Charlottenburg. Gegründet von Dr. Hans-Jürgen Ahlhoff, beraten wir heute Unternehmen, Freiberufler und Privatpersonen in ganz Deutschland."
        actions={
          <>
            <Button href="#kontakt" className={`${HERO_BUTTON} lg:flex-1 2xl:min-w-[320px]`}>
              Erstgespräch vereinbaren
            </Button>
            <Button href="#team" variant="outline" className={`${HERO_BUTTON_OUTLINE} 2xl:min-w-[250px]`}>
              Unser Team
            </Button>
          </>
        }
      />

      <section aria-labelledby="intro-title" className="py-[calc(var(--vs)*120px)]">
        {/* photo at least 560:640 (scaled); when the text column is taller, it grows to the text's height (client's pick) */}
        <div className="container-site grid gap-10 lg:grid-cols-[calc(var(--s)*560px)_minmax(0,1fr)] xl:gap-[60px] 2xl:gap-[100px]">
          <div className="relative mx-auto w-full max-w-[460px] max-lg:order-2 lg:max-w-none" data-reveal="fade">
            <div aria-hidden className="aspect-[560/640]" />
            <CornerFrame className="absolute inset-0" />
            <div className="absolute inset-5 overflow-hidden lg:inset-[calc(var(--s)*20px)]" data-reveal="curtain">
              <Image src="/images/team/karsten-ahlhoff.jpg" alt="Karsten Ahlhoff" fill sizes="(min-width: 1024px) 560px, 460px" className="object-cover object-top" />
            </div>
          </div>
          {/* below lg the column dissolves (contents): heading → photo → quote, 40 apart (the grid gap) */}
          <div className="flex flex-col gap-10 self-center max-lg:contents">
            <SectionHeading
              className="max-lg:order-1"
              id="intro-title"
              eyebrow="Ein persönliches Wort"
              align="lg-left"
              title={
                <>
                  Willkommen <span className="text-blue">in unserer Kanzlei</span>
                </>
              }
            />
            {/* client's pick (point 4): the personal address itself is the quote (18/28, 20/28 from 1180), full column width;
                heading → quote 40, paragraphs 10, quote → name 40 */}
            <figure className="flex w-full flex-col gap-10 max-lg:order-3 max-lg:gap-5 max-lg:items-center max-lg:text-center">
              <blockquote
                className="flex flex-col gap-[10px] border-l-[3px] border-blue pl-5 text-left text-[18px] leading-[28px] font-light italic max-lg:border-l-0 max-lg:pl-0 max-lg:text-center xl:text-[20px]"
                data-reveal
                style={revealDelay(150)}
              >
                <p>
                  „Mein Vater, Dr. Hans-Jürgen Ahlhoff, hat die Kanzlei 1981 in Berlin-Charlottenburg gegründet. Heute führe ich sie gemeinsam
                  mit Dr. Lars Hemling — mit demselben Anspruch: Steuerberatung, die nicht bei der Pflicht stehen bleibt, sondern vorausdenkt.
                </p>
                <p>
                  Unsere Mandanten sind Unternehmer, Gesellschafter und Familien, die eine Beratung auf Augenhöhe suchen. Wir kennen ihre
                  Zahlen, ihre Pläne und ihre Fragen — und sind da, bevor aus einer Frage ein Problem wird.“
                </p>
              </blockquote>
              <figcaption className="flex flex-col gap-1" data-reveal style={revealDelay(250)}>
                <span className="text-[18px] leading-[26px] font-bold 2xl:text-[20px]">Karsten Ahlhoff</span>
                <span className="text-[13px] leading-[18px] text-dark/60">Geschäftsführer &amp; Steuerberater</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* client's pick: no intro (photo / text / facts are on this page already) — straight to the history */}
      <About number={null} intro={false} />

      {/* light → light: Team below brings its own 120 (homepage rhythm), so no bottom padding here */}
      <section aria-labelledby="values-title" className="pt-[calc(var(--vs)*120px)]">
        <div className="container-site flex flex-col gap-(--hg)">
          <SectionHeading
            id="values-title"
            eyebrow="Unsere Werte"
            title={
              <>
                Wofür wir <span className="text-blue">stehen</span>
              </>
            }
            introWidth="max-w-[600px] lg:max-xl:max-w-[520px]"
            intro="Was uns seit 45 Jahren auszeichnet — und was Sie von der Zusammenarbeit mit uns erwarten können."
          />
          <ul className="grid gap-[10px] md:grid-cols-2 xl:grid-cols-4">
            {VALUES.map((v, i) => (
              <li key={v.title} className={`${CARD} flex flex-col gap-5 p-[30px]`} data-reveal style={revealDelay(i * 100)}>
                {/* client's pick: number 50/50 (the timeline years' size), → texts 20, title → text 10 */}
                <span className="text-[50px] leading-[50px] font-bold tracking-[-0.05em] text-blue">{String(i + 1).padStart(2, "0")}</span>
                <div className="flex flex-col gap-[10px]">
                  <h3 className="text-[18px] leading-[24px] font-extrabold tracking-[-0.05em] 2xl:text-[20px] 2xl:leading-[26px]">{v.title}</h3>
                  <p className="leading-[26px] tracking-[-0.03em] text-dark/60">{v.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Team number={null} />
      <Contact number={null} />
    </PageShell>
  );
}
