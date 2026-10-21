import type { Metadata } from "next";
import About from "@/components/About";
import Button from "@/components/Button";
import Contact from "@/components/Contact";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import SectionHeading from "@/components/SectionHeading";
import Team from "@/components/Team";
import { revealDelay } from "@/lib/reveal";
import { ROUTES } from "@/lib/routes";
import { CARD } from "@/lib/styles";

export const metadata: Metadata = {
  title: "Über uns – Dr. Ahlhoff GmbH Steuerberatung Berlin",
  description:
    "Seit 1981 berät die Dr. Ahlhoff GmbH in Berlin-Charlottenburg mittelständische Unternehmen, Freiberufler und Privatpersonen — persönlich, digital und zukunftsorientiert.",
};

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
      <PageHero
        crumbs={[
          { label: "Startseite", href: ROUTES.home },
          { label: "Über uns", href: ROUTES.ueberUns },
        ]}
        eyebrow="Über uns"
        title={
          <>
            Seit 1981 <span className="text-blue">an Ihrer Seite</span>
          </>
        }
        intro="Die Dr. Ahlhoff GmbH ist eine mittelständische Steuerberatungsgesellschaft in Berlin-Charlottenburg. Gegründet von Dr. Hans-Jürgen Ahlhoff, beraten wir heute Unternehmen, Freiberufler und Privatpersonen in ganz Deutschland."
        actions={
          <>
            <Button href="#kontakt">Erstgespräch vereinbaren</Button>
            <Button href="#team" variant="outline">
              Unser Team
            </Button>
          </>
        }
      />

      <About number={null} />

      <section aria-labelledby="values-title" className="py-[calc(var(--vs)*120px)]">
        <div className="container-site flex flex-col gap-(--hg)">
          <SectionHeading
            id="values-title"
            eyebrow="Unsere Werte"
            title={
              <>
                Wofür wir <span className="text-blue">stehen</span>
              </>
            }
            intro="Was uns seit über 40 Jahren auszeichnet — und was Sie von der Zusammenarbeit mit uns erwarten können."
          />
          <ul className="grid gap-[10px] md:grid-cols-2 xl:grid-cols-4">
            {VALUES.map((v, i) => (
              <li key={v.title} className={`${CARD} flex flex-col gap-5 p-[30px]`} data-reveal style={revealDelay(i * 100)}>
                <span className="font-display text-[34px] leading-[34px] font-bold text-blue">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-[18px] leading-[24px] font-extrabold tracking-[-0.05em] 2xl:text-[20px] 2xl:leading-[26px]">{v.title}</h3>
                <p className="leading-[26px] tracking-[-0.03em] text-dark/60">{v.text}</p>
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
