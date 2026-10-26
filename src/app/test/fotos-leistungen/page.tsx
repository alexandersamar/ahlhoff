import type { Metadata } from "next";

/* TEST PAGE (not linked, noindex): 3 Magnific stock photos per service page — previews are Magnific's own thumbnails,
   the links open the photo page (download there). Delete when the photos are chosen. */
export const metadata: Metadata = { title: "Test – Fotos Leistungen", robots: { index: false, follow: false } };

const SERVICES = [
  {
    "slug": "erstellung-jahresabschluesse-finanzbuchfuehrungen",
    "best": 3,
    "why": "das jetzige Foto (schon lizenziert): Taschenrechner, Belege, Laptop — passt am besten zu Abschluss und Buchführung",
    "title": "Erstellung von Jahresabschlüssen und Finanzbuchführungen",
    "photos": [
      {
        "href": "https://www.magnific.com/free-photo/business-sales-manager-work-finalizes-strategy-planning-her-office_417799038.htm",
        "src": "https://img.magnific.com/free-photo/business-sales-manager-work-finalizes-strategy-planning-her-office_482257-124019.jpg?semt=ais_hybrid&w=740&q=80",
        "premium": false
      },
      {
        "href": "https://www.magnific.com/free-photo/beautiful-thoughtful-woman-glasses-striped-shirt-working-with-documents-home_7725045.htm",
        "src": "https://img.magnific.com/free-photo/beautiful-thoughtful-woman-glasses-striped-shirt-working-with-documents-home_171337-13057.jpg?semt=ais_hybrid&w=740&q=80",
        "premium": false
      },
      {
        "href": "https://www.magnific.com/premium-photo/closeup-womans-hand-checking-financial-paper-beside-laptop-wooden-desk-bookkeeping-finance-audit-taxes_328368815.htm",
        "src": "https://img.magnific.com/premium-photo/closeup-womans-hand-checking-financial-paper-beside-laptop-wooden-desk-bookkeeping-finance-audit-taxes_663268-3953.jpg?ga=GA1.1.667347231.1793006410&semt=ais_hybrid&w=740&q=80",
        "premium": true
      },
      {
        "href": "/images/services/betriebswirtschaft.jpg",
        "src": "/images/services/betriebswirtschaft.jpg",
        "premium": false,
        "current": true
      }
    ]
  },
  {
    "slug": "planung-holdingmodelle",
    "best": 2,
    "why": "Gesellschafter am Tisch mit Auswertungen — Strategie und Struktur",
    "title": "Planung von Holdingmodellen",
    "photos": [
      {
        "href": "https://www.magnific.com/free-photo/business-meeting-office_38259561.htm",
        "src": "https://img.magnific.com/free-photo/business-meeting-office_1268-21537.jpg?ga=GA1.1.667347231.1793006410&semt=ais_hybrid&w=740&q=80",
        "premium": false
      },
      {
        "href": "https://www.magnific.com/free-photo/businesspeople-working-hard_855802.htm",
        "src": "https://img.magnific.com/free-photo/businesspeople-working-hard_1098-620.jpg?ga=GA1.1.667347231.1793006410&semt=ais_hybrid&w=740&q=80",
        "premium": false
      },
      {
        "href": "https://www.magnific.com/premium-photo/four-businessmen-reviewing-financial-charts-office-meeting_428008587.htm",
        "src": "https://img.magnific.com/premium-photo/four-businessmen-reviewing-financial-charts-office-meeting_1021802-43230.jpg?ga=GA1.1.667347231.1793006410&semt=ais_hybrid&w=740&q=80",
        "premium": true
      }
    ]
  },
  {
    "slug": "steuergestaltung-kapitalgesellschaften",
    "best": 1,
    "why": "Beratung einer Geschäftsführerin mit Zahlen — GmbH-Ebene",
    "title": "Steuergestaltung für Kapitalgesellschaften",
    "photos": [
      {
        "href": "https://www.magnific.com/free-photo/portrait-successful-businessmen-office-two-serious-man-suits-working-with-computer-table-making-decisions-developing-strategy-business-growth-business-growth-finance-concept_26921825.htm",
        "src": "https://img.magnific.com/free-photo/portrait-successful-businessmen-office-two-serious-man-suits-working-with-computer-table-making-decisions-developing-strategy-business-growth-business-growth-finance-concept_74855-24621.jpg?ga=GA1.1.667347231.1793006410&semt=ais_hybrid&w=740&q=80",
        "premium": false
      },
      {
        "href": "https://www.magnific.com/free-photo/business-couple-analyzing-charts_17290378.htm",
        "src": "https://img.magnific.com/free-photo/business-couple-analyzing-charts_329181-19359.jpg?ga=GA1.1.667347231.1793006410&semt=ais_hybrid&w=740&q=80",
        "premium": false
      },
      {
        "href": "https://www.magnific.com/free-photo/two-businesspeople-discussing-contract-office_3308935.htm",
        "src": "https://img.magnific.com/free-photo/two-businesspeople-discussing-contract-office_23-2147923307.jpg?ga=GA1.1.667347231.1793006410&semt=ais_hybrid&w=740&q=80",
        "premium": false
      }
    ]
  },
  {
    "slug": "unternehmensnachfolge",
    "best": 0,
    "why": "Seniorpaar mit Berater — Übergabe in der Familie",
    "title": "Unternehmensnachfolge",
    "photos": [
      {
        "href": "https://www.magnific.com/premium-photo/client-meeting-office-meeting-22_374977661.htm",
        "src": "https://img.magnific.com/premium-photo/client-meeting-office-meeting-22_1266756-651.jpg?ga=GA1.1.667347231.1793006410&semt=ais_hybrid&w=740&q=80",
        "premium": true
      },
      {
        "href": "https://www.magnific.com/premium-photo/two-happy-businessmen-shaking-hands-while-sitting-office-together_361499865.htm",
        "src": "https://img.magnific.com/premium-photo/two-happy-businessmen-shaking-hands-while-sitting-office-together_425904-49730.jpg?ga=GA1.1.667347231.1793006410&semt=ais_hybrid&w=740&q=80",
        "premium": true
      },
      {
        "href": "https://www.magnific.com/free-photo/boss-assisting-her-employee-with-documents_7285987.htm",
        "src": "https://img.magnific.com/free-photo/boss-assisting-her-employee-with-documents_171337-5907.jpg?ga=GA1.1.667347231.1793006410&semt=ais_hybrid&w=740&q=80",
        "premium": false
      }
    ]
  },
  {
    "slug": "steuerberatung-privatpersonen",
    "best": 0,
    "why": "Paar im Beratungsgespräch — persönlich, privat",
    "title": "Steuerberatung Privatpersonen",
    "photos": [
      {
        "href": "https://www.magnific.com/free-photo/young-happy-woman-her-husband-signing-agreement-with-insurance-agent-meeting_25751448.htm",
        "src": "https://img.magnific.com/free-photo/young-happy-woman-her-husband-signing-agreement-with-insurance-agent-meeting_637285-3078.jpg?ga=GA1.1.667347231.1793006410&semt=ais_hybrid&w=740&q=80",
        "premium": false
      },
      {
        "href": "https://www.magnific.com/premium-photo/cropped-shot-young-couple-going-through-paperwork-while-doing-their-budget-home_289478997.htm",
        "src": "https://img.magnific.com/premium-photo/cropped-shot-young-couple-going-through-paperwork-while-doing-their-budget-home_1176719-2460.jpg?ga=GA1.1.667347231.1793006410&semt=ais_hybrid&w=740&q=80",
        "premium": true
      },
      {
        "href": "https://www.magnific.com/premium-photo/real-estate-investment-planning_416120086.htm",
        "src": "https://img.magnific.com/premium-photo/real-estate-investment-planning_944525-88385.jpg?ga=GA1.1.667347231.1793006410&semt=ais_hybrid&w=740&q=80",
        "premium": true
      }
    ]
  },
  {
    "slug": "digitale-prozessoptimierung",
    "best": 3,
    "why": "heller Arbeitsplatz, Dashboard auf dem Laptop — modern und digital, ohne Symbolgrafik",
    "title": "Digitale Prozessoptimierung",
    "photos": [
      {
        "href": "https://www.magnific.com/free-photo/cloud-computing-data-management-concept_17433093.htm",
        "src": "https://img.magnific.com/free-photo/cloud-computing-data-management-concept_53876-127747.jpg?ga=GA1.1.667347231.1793006410&semt=ais_hybrid&w=740&q=80",
        "premium": false
      },
      {
        "href": "https://www.magnific.com/free-photo/business-person-looking-finance-graphs_44137975.htm",
        "src": "https://img.magnific.com/free-photo/business-person-looking-finance-graphs_23-2150461323.jpg?ga=GA1.1.667347231.1793006410&semt=ais_hybrid&w=740&q=80",
        "premium": false
      },
      {
        "href": "https://www.magnific.com/free-photo/elegant-businesswoman-dressed-formally-surrounded-by-papers-documents_9616781.htm",
        "src": "https://img.magnific.com/free-photo/elegant-businesswoman-dressed-formally-surrounded-by-papers-documents_273609-4731.jpg?ga=GA1.1.667347231.1793006410&semt=ais_hybrid&w=740&q=80",
        "premium": false
      },
      {"href": "https://www.magnific.com/premium-photo/woman-analyzing-financial-data-laptop-office_429733649.htm", "src": "https://img.magnific.com/premium-photo/woman-analyzing-financial-data-laptop-office_971166-171903.jpg?semt=ais_hybrid&w=740&q=80", "premium": true, "new": true},
      {"href": "https://www.magnific.com/free-photo/closeup-hands-business-meeting_21071227.htm", "src": "https://img.magnific.com/free-photo/closeup-hands-business-meeting_93675-132440.jpg?ga=GA1.1.1108794932.1793008993&semt=ais_hybrid&w=740&q=80", "premium": false, "new": true},
      {"href": "https://www.magnific.com/free-photo/blonde-young-businesswoman-sitting-workplace-looking-digital-tablet-office_4029893.htm", "src": "https://img.magnific.com/free-photo/blonde-young-businesswoman-sitting-workplace-looking-digital-tablet-office_23-2148073235.jpg?ga=GA1.1.1108794932.1793008993&semt=ais_hybrid&w=740&q=80", "premium": false, "new": true}
    ]
  },
  {
    "slug": "betriebswirtschaftliche-beratung",
    "best": 3,
    "why": "Beratungsgespräch vor Diagrammen — Zahlen und Beratung in einem Bild",
    "title": "Betriebswirtschaftliche Beratung",
    "photos": [
      {
        "href": "https://www.magnific.com/free-photo/business-team-present-investor-working-new-startup-project-finance-meeting_1211593.htm",
        "src": "https://img.magnific.com/free-photo/business-team-present-investor-working-new-startup-project-finance-meeting_1421-96.jpg?ga=GA1.1.667347231.1793006410&semt=ais_hybrid&w=740&q=80",
        "premium": false
      },
      {
        "href": "https://www.magnific.com/premium-photo/colleagues-meeting-business-partners-are-analyzing-companys-investment-situation-brainstorming-plans-new-business-projects-strategy-analysis-business-planning_372535390.htm",
        "src": "https://img.magnific.com/premium-photo/colleagues-meeting-business-partners-are-analyzing-companys-investment-situation-brainstorming-plans-new-business-projects-strategy-analysis-business-planning_1016675-7692.jpg?ga=GA1.1.667347231.1793006410&semt=ais_hybrid&w=740&q=80",
        "premium": true
      },
      {
        "href": "https://www.magnific.com/premium-photo/part-office-workspace-with-laptop_205272806.htm",
        "src": "https://img.magnific.com/premium-photo/part-office-workspace-with-laptop_236854-59442.jpg?ga=GA1.1.667347231.1793006410&semt=ais_hybrid&w=740&q=80",
        "premium": true
      },
      {"href": "https://www.magnific.com/premium-photo/business-professionals-meeting-discussing-data-screen_281163078.htm", "src": "https://img.magnific.com/premium-photo/business-professionals-meeting-discussing-data-screen_1294240-23187.jpg?ga=GA1.1.1108794932.1793008993&semt=ais_hybrid&w=740&q=80", "premium": true, "new": true},
      {"href": "https://www.magnific.com/premium-photo/confident-business-coach-gives-presentation-flip-chart-young-woman-man-are-talking-discussing-business-project-schedules-office_39421329.htm", "src": "https://img.magnific.com/premium-photo/confident-business-coach-gives-presentation-flip-chart-young-woman-man-are-talking-discussing-business-project-schedules-office_168991-1840.jpg?ga=GA1.1.1108794932.1793008993&semt=ais_hybrid&w=740&q=80", "premium": true, "new": true},
      {"href": "https://www.magnific.com/free-photo/business-research_5398843.htm", "src": "https://img.magnific.com/free-photo/business-research_1098-12824.jpg?ga=GA1.1.1108794932.1793008993&semt=ais_hybrid&w=740&q=80", "premium": false, "new": true}
    ]
  }
];

export default function FotosLeistungenPage() {
  return (
    <main className="container-site flex flex-col gap-[60px] pt-[150px] pb-[120px]">
      <h1 className="font-display text-h2 font-bold uppercase">Fotos für die Leistungsseiten</h1>
      {SERVICES.map((s, si) => (
        <section key={s.slug} className="flex flex-col gap-5">
          <h2 className="text-[20px] leading-[26px] font-extrabold">
            {si + 1}. {s.title}
          </h2>
          <ul className={`grid gap-[10px] md:grid-cols-3 ${s.photos.length === 4 ? "xl:grid-cols-4" : ""}`}>
            {s.photos.map((p, i) => (
              <li key={p.href} className={`flex flex-col gap-[10px] ${i === s.best ? "outline-[3px] outline-offset-[6px] outline-red outline" : ""}`}>
                {/* eslint-disable-next-line @next/next/no-img-element -- remote preview on a test page */}
                <img src={p.src} alt="" className="aspect-[3/2] w-full object-cover" />
                {i === s.best && <span className="w-fit bg-red px-2 py-1 text-[13px] leading-[18px] font-bold text-white">Empfehlung: {s.why}</span>}
                <a href={p.href} target="_blank" rel="noopener noreferrer" className="text-[14px] leading-5 text-blue underline">
                  {"current" in p ? "Aktuelles Foto (bereits auf der Seite, lizenziert)" : `${s.slug.slice(0, 3).toUpperCase()}-${i + 1}${"new" in p ? " (neu)" : ""} · ${p.premium ? "Premium" : "Free"} · auf Magnific öffnen / herunterladen`}
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
