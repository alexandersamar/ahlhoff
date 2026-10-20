import SectionHeading from "@/components/SectionHeading";
import { revealDelay } from "@/lib/reveal";

type FaqItem = { question: string; answer: string };

const FAQ: FaqItem[] = [
  {
    question: "Welche Unternehmen betreut die Dr. Ahlhoff GmbH?",
    answer:
      "Wir betreuen vorwiegend wachstumsorientierte Unternehmer, GmbHs, Kapitalgesellschaften, Holding-Strukturen sowie Familienunternehmen — deutschlandweit. Unser Fokus liegt auf proaktiver Steuerberatung, die über die reine Pflichterfüllung hinausgeht.",
  },
  {
    question: "Ist eine Zusammenarbeit auch ohne Standort in Berlin möglich?",
    answer:
      "Ja. Dank digitaler Mandatsführung arbeiten wir standortunabhängig mit Mandanten in ganz Deutschland zusammen. Belege, Abstimmungen und Beratungsgespräche laufen vollständig digital — effizient und revisionssicher.",
  },
  {
    question: "Welche Leistungen umfasst die laufende Steuerberatung?",
    answer:
      "Unser Leistungsspektrum reicht von der Finanzbuchhaltung und Lohnabrechnung über Jahresabschlüsse und Steuererklärungen bis hin zur strategischen Steuergestaltung, Unternehmensnachfolge und Immobilienberatung.",
  },
  {
    question: "Wie läuft der Wechsel von meinem bisherigen Steuerberater ab?",
    answer:
      "Wir übernehmen die komplette Übergangskoordination: Anforderung der Unterlagen beim Vorgänger, Datenübernahme und Einrichtung der digitalen Infrastruktur. In der Regel ist der Wechsel innerhalb weniger Wochen abgeschlossen.",
  },
  {
    question: "Was bedeutet “steueroptimierte Mitarbeiter-Benefits”?",
    answer:
      "Wir gestalten Zusatzleistungen und Sachbezüge so, dass sie für Arbeitgeber und Arbeitnehmer steuerlich vorteilhaft sind — insbesondere für GmbH-Geschäftsführer. So lassen sich Nettovorteile erzielen, ohne die Lohnnebenkosten zu erhöhen.",
  },
];

/** Index opened by default — Figma shows the 2nd question expanded. */
const DEFAULT_OPEN = 1;

/**
 * FAQ accordion (Figma "faq" 9403:6519, expanded item 9403:6535).
 * Native <details>/<summary>: keyboard + screen-reader support without JS; the shared
 * `name` makes it an exclusive accordion (one item open at a time) in supporting browsers.
 */
export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-header py-[60px] lg:py-[calc(var(--s)*60px)]">
      <div className="container-site flex flex-col gap-10 lg:gap-[calc(var(--s)*60px)]">
        <SectionHeading
          id="faq-title"
          number="05"
          eyebrow="Fragen & Antworten"
          title={
            <>
              <span className="text-blue">Häufig</span> gestellte Fragen
            </>
          }
        />

        <div className="flex flex-col gap-[10px] lg:gap-[calc(var(--s)*10px)]">
          {/* items (closed 96 / open 148): Figma 1px INSIDE stroke blue 60% → 20% and fill white → white 60%,
              both linear to bottom over the item height, background blur 30. No radius → border-image over a
              border-box fill (bg-origin-border, so the fill gradient also spans the stroke area as in Figma). */}
          {FAQ.map((item, i) => (
            <details
              key={item.question}
              name="faq"
              open={i === DEFAULT_OPEN}
              className="accordion group relative isolate border [border-image:linear-gradient(to_bottom,color-mix(in_srgb,var(--color-blue)_60%,transparent),color-mix(in_srgb,var(--color-blue)_20%,transparent))_1] bg-linear-to-b from-white to-white/60 bg-origin-border shadow-3 backdrop-blur-glass"
              data-reveal
              style={revealDelay(i * 80)}
            >
              <summary className="relative flex cursor-pointer list-none items-start gap-3 px-[19px] pt-[19px] pb-[29px] outline-none transition-[padding] duration-500 motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-inset group-open:pb-[10px] md:gap-5 md:px-[29px] md:pt-[29px] md:pb-[39px] md:group-open:pb-[10px] lg:gap-[calc(var(--s)*20px)] lg:px-[calc(var(--s)*30px-1px)] lg:pt-[calc(var(--s)*30px-1px)] lg:pb-[calc(var(--s)*40px-1px)] lg:group-open:pb-[calc(var(--s)*10px)] [&::-webkit-details-marker]:hidden">
                <span className="min-w-0 flex-1 text-lead font-extrabold tracking-[-0.05em] md:text-question lg:text-[max(18px,round(calc(var(--s)*22px),1px))] lg:leading-[max(22px,round(calc(var(--s)*26px),2px))] transition-colors group-open:text-blue hover:text-blue">
                  <span className="text-blue">{i + 1}.</span> {item.question}
                </span>
                {/* -mb-[10px]: the 36px arrow overhangs the 26px title line, so the answer can sit 10px below the title */}
                <span
                  className="relative -mb-[10px] block h-8 w-12 shrink-0 md:h-9 md:w-[62px] lg:-mb-[calc(var(--s)*10px)] lg:h-[max(28px,calc(var(--s)*36px))] lg:w-[max(48px,calc(var(--s)*62px))] rounded-full bg-light shadow-button-inset transition-[background-color,box-shadow] duration-500 group-open:bg-blue group-open:shadow-none motion-reduce:transition-none"
                >
                  {/* Figma arrow (9403:6532): pill light + inner shadow → blue when open; only the 12×6 chevron turns
                      (dark → white). The chevron is the Figma vector, used as a mask so its colour can transition. */}
                  <span
                    aria-hidden
                    className="absolute top-1/2 left-1/2 h-2 w-3.5 -translate-1/2 bg-dark [mask:url(/images/faq/chevron.svg)_center/contain_no-repeat] transition-[rotate,background-color] duration-500 group-open:rotate-180 group-open:bg-white motion-reduce:transition-none"
                  />
                </span>
              </summary>
              <p className="relative translate-y-2 px-[19px] pb-[19px] text-body leading-[26px] tracking-[-0.03em] opacity-0 transition-[opacity,translate] duration-500 group-open:translate-y-0 group-open:opacity-100 group-open:delay-100 motion-reduce:transition-none md:pr-[111px] md:pb-[29px] md:pl-[29px] lg:pr-[calc(var(--s)*50px-1px+max(48px,calc(var(--s)*62px)))] lg:pb-[calc(var(--s)*30px-1px)] lg:pl-[calc(var(--s)*30px-1px)]">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
