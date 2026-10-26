import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { SERVICE_EXTRAS } from "@/lib/services-content";
import { CARD } from "@/lib/styles";

/* TEST PAGE (not linked, noindex): icon proposals for the empty rings in the "Leistungsumfang" cards — the real card with
   each candidate (Magnific PNG previews, tinted blue). Delete when the icons are in. */
export const metadata: Metadata = { title: "Test – Icons Leistungsumfang", robots: { index: false, follow: false } };

const PICKS: { slug: string; block: string; best: number; why: string; icons: { href: string; src: string }[] }[] = [
  {
    "slug": "erstellung-jahresabschluesse-finanzbuchfuehrungen",
    "block": "Laufende Finanzbuchführung",
    "best": 0,
    "why": "offenes Kassenbuch + Rechner — sofort als Buchführung lesbar, gleiche Linie wie unsere Icons",
    "icons": [
      {
        "href": "https://www.magnific.com/icon/calculator_4696483",
        "src": "https://cdn-icons-png.magnific.com/256/4696/4696483.png"
      },
      {
        "href": "https://www.magnific.com/icon/accounting_1548097",
        "src": "https://cdn-icons-png.magnific.com/256/1548/1548097.png"
      }
    ]
  },
  {
    "slug": "erstellung-jahresabschluesse-finanzbuchfuehrungen",
    "block": "Lohnbuchhaltung (auf Wunsch)",
    "best": 0,
    "why": "Abrechnung im Umschlag, dünne Linie; die Alternative ist deutlich fetter und passt nicht zum Set",
    "icons": [
      {
        "href": "https://www.magnific.com/icon/salary_2830566",
        "src": "https://cdn-icons-png.magnific.com/256/2830/2830566.png"
      },
      {
        "href": "https://www.magnific.com/icon/contract_3522253",
        "src": "https://cdn-icons-png.magnific.com/256/3522/3522253.png"
      }
    ]
  },
  {
    "slug": "steuergestaltung-kapitalgesellschaften",
    "block": "Prüfung & Verfahren",
    "best": 0,
    "why": "Dokument mit Lupe und Haken — klar „geprüft“, ruhiger als die Checkliste",
    "icons": [
      {
        "href": "https://www.magnific.com/icon/audit_9065722",
        "src": "https://cdn-icons-png.magnific.com/256/9065/9065722.png"
      },
      {
        "href": "https://www.magnific.com/icon/checklist_9084243",
        "src": "https://cdn-icons-png.magnific.com/256/9084/9084243.png"
      }
    ]
  },
  {
    "slug": "digitale-prozessoptimierung",
    "block": "Digitale Zusammenarbeit",
    "best": 0,
    "why": "zwei Personen im Videocall + Chat — zeigt Zusammenarbeit, nicht nur einen Anruf",
    "icons": [
      {
        "href": "https://www.magnific.com/icon/video-call_4949315",
        "src": "https://cdn-icons-png.magnific.com/256/4949/4949315.png"
      },
      {
        "href": "https://www.magnific.com/icon/videocall_6749130",
        "src": "https://cdn-icons-png.magnific.com/256/6749/6749130.png"
      }
    ]
  },
  {
    "slug": "betriebswirtschaftliche-beratung",
    "block": "Planung",
    "best": 1,
    "why": "Planrolle mit Diagramm und Stift — „Planung“ ohne Währungszeichen, weniger überladen",
    "icons": [
      {
        "href": "https://www.magnific.com/icon/report_8581091",
        "src": "https://cdn-icons-png.magnific.com/256/8581/8581091.png"
      },
      {
        "href": "https://www.magnific.com/icon/plan_3050438",
        "src": "https://cdn-icons-png.magnific.com/256/3050/3050438.png"
      }
    ]
  }
];

const RING =
  "grid size-16 shrink-0 place-items-center rounded-full border border-blue/20 bg-linear-to-b from-blue/10 to-blue/0 bg-origin-border xl:size-20";
const TINT = "[filter:invert(29%)_sepia(62%)_saturate(1050%)_hue-rotate(196deg)_brightness(92%)_contrast(90%)]";

export default function IconsTestPage() {
  return (
    <PageShell>
      <div className="container-site flex flex-col gap-[60px] pt-[150px] pb-[120px]">
        <div className="flex flex-col gap-[10px]">
          <h1 className="font-display text-h2 font-bold uppercase">Icons für Leistungsumfang</h1>
          <p className="text-dark/60">Vorschau aus Magnific (blau eingefärbt, dünner als final). Final als SVG in unserer Linienstärke, € statt $.</p>
        </div>
        {PICKS.map((pick) => {
          const block = SERVICE_EXTRAS[pick.slug].scope.find((b) => b.title === pick.block)!;
          return (
            <section key={pick.block} className="flex flex-col gap-5">
              <h2 className="text-[20px] leading-[26px] font-extrabold">{pick.block}</h2>
              <div className="grid gap-[10px] md:grid-cols-2">
                {pick.icons.map((icon, i) => (
                  <div key={icon.href} className={`flex flex-col gap-[10px] ${i === pick.best ? "outline outline-[3px] outline-offset-[6px] outline-red" : ""}`}>
                    <div className={`${CARD} flex flex-col gap-5 p-[30px]`}>
                      <span className={RING}>
                        {/* eslint-disable-next-line @next/next/no-img-element -- remote preview on a test page */}
                        <img src={icon.src} alt="" width={34} height={34} className={`size-[34px] ${TINT}`} />
                      </span>
                      <h3 className="text-[18px] leading-[24px] font-extrabold tracking-[-0.05em] 2xl:text-[20px] 2xl:leading-[26px]">{block.title}</h3>
                      <ul className="flex flex-col gap-2">
                        {block.items.map((item) => (
                          <li key={item} className="flex gap-[10px] leading-[26px] tracking-[-0.03em] text-dark/80">
                            <span aria-hidden className="flex h-[26px] shrink-0 items-center">
                              <span className="h-[1.5px] w-3 bg-red" />
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <a href={icon.href} target="_blank" rel="noopener noreferrer" className="text-[14px] leading-5 text-blue underline">
                      {i === pick.best ? "Empfehlung" : "Alternative"} · auf Magnific öffnen / herunterladen
                    </a>
                    {i === pick.best && <span className="w-fit bg-red px-2 py-1 text-[13px] leading-[18px] font-bold text-white">Passt besser: {pick.why}</span>}
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </PageShell>
  );
}
