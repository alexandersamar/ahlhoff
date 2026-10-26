import FaqCardToggle from "@/components/FaqCardToggle";
import SectionHeading from "@/components/SectionHeading";
import type { Locale } from "@/lib/i18n";
import { revealDelay } from "@/lib/reveal";

export type FaqItem = { question: string; answer: string };

const FAQ: FaqItem[] = [
  {
    question: "Welche Unternehmen betreut die Dr. Ahlhoff GmbH?",
    answer:
      "Wir betreuen vorwiegend wachstumsorientierte Einzelunternehmen, Kapitalgesellschaften, Holding-Strukturen sowie Personengesellschaften — deutschlandweit. Unser Fokus liegt auf persönlicher, proaktiver Steuerberatung, die über die reine Abarbeitung steuerlicher Pflichten hinausgeht.",
  },
  {
    question: "Ist eine Zusammenarbeit auch ohne Standort in Berlin möglich?",
    answer:
      "Ja. Dank digitaler Mandatsführung arbeiten wir standortunabhängig mit Mandanten in ganz Deutschland zusammen. Belege, Abstimmungen und Beratungsgespräche laufen vollständig digital — effizient und revisionssicher.",
  },
  {
    question: "Welche Leistungen umfasst die laufende Steuerberatung?",
    answer:
      "Unser Leistungsspektrum reicht von der Erstellung der Finanzbuchhaltung und der Lohnabrechnung über die Erstellung von Jahresabschlüssen und Steuererklärungen bis hin zur strategischen Steuergestaltung und der Konzeption von Steuersparmodellen. Die steuerliche Beratung in Fragen der Unternehmensnachfolge gehört ebenfalls zu unseren Kernkompetenzen.",
  },
  {
    question: "Wie läuft der Wechsel von meinem bisherigen Steuerberater ab?",
    answer:
      "Wir übernehmen die komplette Übergangskoordination: Anforderung der Unterlagen beim Vorgänger, Datenübernahme und Einrichtung der digitalen Infrastruktur. In der Regel ist der Wechsel innerhalb weniger Wochen abgeschlossen. Die Mandatsübernahme ist kostenlos.",
  },
  {
    question: "Was bedeutet „steueroptimierte Mitarbeiter-Benefits“?",
    answer:
      "Wir gestalten Zusatzleistungen und Sachbezüge so, dass sie für Arbeitgeber und Arbeitnehmer steuerlich vorteilhaft sind — insbesondere für GmbH-Geschäftsführer. So lassen sich für Arbeitgeber und Arbeitnehmer Nettovorteile erzielen, ohne die Lohnkosten zu erhöhen.",
  },
  {
    question: "Wie wird der Prozess bei einer Umstrukturierung begleitet?",
    answer: "Zunächst steht eine sorgfältige Analyse der bestehenden Struktur und der Ziele. Auf dieser Grundlage entwickeln wir ein steuerlich tragfähiges Konzept und stimmen es eng mit dem Mandanten ab. Für die Umsetzung arbeiten wir mit den Notaren und Rechtsanwälten des Mandanten zusammen oder empfehlen auf Wunsch Partner, mit denen uns eine langjährige Zusammenarbeit verbindet. Den gesamten Prozess koordinieren wir bis zum Abschluss.",
  },
];

const FAQ_EN: FaqItem[] = [
  {
    question: "Which businesses does Dr. Ahlhoff GmbH advise?",
    answer:
      "We mainly advise growth-oriented sole proprietorships, corporations, holding structures and partnerships — across Germany. Our focus is on personal, proactive tax advice that goes beyond simply meeting tax obligations.",
  },
  {
    question: "Can we work together if you are not based in Berlin?",
    answer:
      "Yes. Thanks to digital client management, we work with clients all over Germany regardless of location. Receipts, coordination and consultations are handled entirely digitally — efficiently and audit-proof.",
  },
  {
    question: "What does ongoing tax advice include?",
    answer:
      "Our services range from financial bookkeeping and payroll to annual financial statements and tax returns, through to strategic tax planning and the design of tax-saving structures. Tax advice on business succession is also one of our core competencies.",
  },
  {
    question: "How does switching from my current tax adviser work?",
    answer:
      "We coordinate the entire transition: requesting the documents from your previous adviser, transferring the data and setting up the digital infrastructure. The switch is usually completed within a few weeks. Taking over the mandate is free of charge.",
  },
  {
    question: "What are “tax-optimised employee benefits”?",
    answer:
      "We structure additional benefits and benefits in kind so that they are tax-efficient for both employer and employee — especially for GmbH managing directors. This creates net advantages for employers and employees without increasing payroll costs.",
  },
  {
    question: "How do you support a restructuring?",
    answer:
      "We start with a careful analysis of the existing structure and your goals. On this basis we develop a tax-sound concept and agree it closely with you. For the implementation we work with your notaries and lawyers or, if you wish, recommend partners we have worked with for many years. We coordinate the entire process through to completion.",
  },
];

/** Index opened by default — Figma shows the 2nd question expanded. */
const DEFAULT_OPEN = 1;

/**
 * FAQ accordion (Figma "faq" 9403:6519, expanded item 9403:6535).
 * Native <details>/<summary>: keyboard + screen-reader support without JS; the shared
 * `name` makes it an exclusive accordion (one item open at a time) in supporting browsers.
 */
/**
 * `number`: eyebrow number ("05" on the homepage); `null` hides it (sub-pages).
 * `items`: questions (default: the homepage FAQ; service pages pass their own).
 */
export default function Faq({ number = "05", items, locale = "de" }: { number?: string | null; items?: FaqItem[]; locale?: Locale } = {}) {
  const en = locale === "en";
  items ??= en ? FAQ_EN : FAQ;
  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-header py-[calc(var(--vs)*60px)]">
      <div className="container-site flex flex-col gap-(--hg)">
        <SectionHeading
          id="faq-title"
          number={number ?? undefined}
          eyebrow={en ? "Questions & answers" : "Fragen & Antworten"}
          title={
            <>
              {en ? (
                <>
                  <span className="text-blue">Frequently</span> asked questions
                </>
              ) : (
                <>
                  <span className="text-blue">Häufig</span> gestellte Fragen
                </>
              )}
            </>
          }
        />

        <FaqCardToggle />
        <div className="flex flex-col gap-[10px]">
          {/* Items: Figma 1px INSIDE stroke blue 60% → 20% and fill white → white 60%, both linear to bottom over the item
              height, background blur 30 (border-image over a border-box fill, no radius). Same box on every step: 30
              padding; a text block (question, answer 10 below it) and the 62×36 arrow pill 30 to its right (absolute) — the answer
              keeps the question's width (right padding = pill + gap). Closed: 30 + 36 + 30 = 96 like Figma. */}
          {items.map((item, i) => (
            <details
              key={item.question}
              name="faq"
              open={i === DEFAULT_OPEN}
              className="accordion group relative isolate cursor-pointer border [border-image:linear-gradient(to_bottom,color-mix(in_srgb,var(--color-blue)_60%,transparent),color-mix(in_srgb,var(--color-blue)_20%,transparent))_1] bg-linear-to-b from-white to-white/60 bg-origin-border p-[29px] shadow-3 backdrop-blur-glass"
              data-reveal
              style={revealDelay(i * 80)}
            >
              <summary className="relative flex min-h-9 cursor-pointer list-none items-center pr-[92px] outline-none transition-[min-height] duration-500 ease-out-soft group-open:min-h-0 group-open:items-start motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-4 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0 flex-1 text-[18px] leading-[22px] font-extrabold tracking-[-0.05em] transition-colors group-open:text-blue hover:text-blue 2xl:text-[22px] 2xl:leading-[26px]">
                  <span className="text-blue">{i + 1}.</span> {item.question}
                </span>
                <span className="absolute top-1/2 right-0 block h-9 w-[62px] -translate-y-1/2 rounded-full bg-light shadow-button-inset transition-[background-color,box-shadow,top,translate] duration-500 group-open:top-0 group-open:translate-y-0 group-open:bg-blue group-open:shadow-none motion-reduce:transition-none">
                  {/* Figma arrow (9403:6532): pill light + inner shadow → blue when open; only the 12×6 chevron turns
                      (dark → white). The chevron is the Figma vector, used as a mask so its colour can transition. */}
                  <span
                    aria-hidden
                    className="absolute top-1/2 left-1/2 h-2 w-3.5 -translate-1/2 bg-dark [mask:url(/images/faq/chevron.svg)_center/contain_no-repeat] transition-[rotate,background-color] duration-500 group-open:rotate-180 group-open:bg-white motion-reduce:transition-none"
                  />
                </span>
              </summary>
              {/* 10 below the question: the pill is absolute (top right), the summary keeps its 36px height only while
                  closed (min-h), so open it is exactly the question's height. Closed, question and pill are vertically centred. */}
              <p className="relative translate-y-2 pt-[10px] pr-[92px] text-body leading-[26px] tracking-[-0.03em] opacity-0 transition-[opacity,translate] duration-500 group-open:translate-y-0 group-open:opacity-100 group-open:delay-100 motion-reduce:transition-none">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
