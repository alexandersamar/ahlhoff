import ContactForm from "@/components/ContactForm";
import ContactMap, { MAPS_URL } from "@/components/ContactMap";
import SectionHeading from "@/components/SectionHeading";
import { revealDelay } from "@/lib/reveal";

// width: Figma item width on the 1420 container, so justify-between lands on the exact Figma x positions
// (below 1500 the items keep their natural width — the values scale with --s)
const INFO = [
  { label: "Telefon:", value: "(030) 306985-0", href: "tel:+49303069850", width: "min-[1500px]:w-[122px]" },
  { label: "Email:", value: "email@ahlhoff.de", href: "mailto:email@ahlhoff.de", width: "min-[1500px]:w-[142px]" },
  { label: "Adresse:", value: "Kaiserdamm 31, 14057 Berlin", href: MAPS_URL, external: true, width: "min-[1500px]:w-[239px]" },
];

/** Contact section (Figma "contacts" 9403:6413): title, contact details, map + 2-step callback form. */
export default function Contact() {
  return (
    <section id="kontakt" aria-labelledby="kontakt-title" className="scroll-mt-header pt-[60px] pb-[60px] lg:pt-[calc(var(--s)*60px)] lg:pb-[calc(var(--s)*120px)]">
      {/* Desktop sizes scale with the stepped container (--s = container / 1420, see globals.css): 1420 → 1180 → 960 */}
      <div className="container-site grid gap-10 lg:grid-cols-2 lg:gap-[calc(var(--s)*120px)]">
        {/* Text column */}
        <div className="flex min-w-0 flex-col gap-10 lg:gap-[calc(var(--s)*40px)]">
          <SectionHeading
            id="kontakt-title"
            number="06"
            eyebrow="Kontakt"
            align="left"
            // Figma "title" 9403:6426: 20px gaps, Light intro
            gap={20}
            introWeight="light"
            title={
              <>
                Bereit für ein <br />
                erstes <span className="text-blue">Gespräch?</span>
              </>
            }
            intro={
              <>
                Schreiben Sie uns oder rufen Sie direkt an.
                <br />
                <span className="font-semibold text-dark">Wir melden uns innerhalb von 24 Stunden.</span>
              </>
            }
          />

          <ul className="flex flex-wrap justify-between gap-x-10 gap-y-5 lg:gap-x-[calc(var(--s)*40px)]" data-reveal style={revealDelay(300)}>
            {INFO.map((item) => (
              <li key={item.label} className={`flex flex-col whitespace-nowrap ${item.width}`}>
                <span className="text-body leading-[26px] tracking-[-0.03em] text-dark/60">{item.label}</span>
                <a
                  href={item.href}
                  {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="text-h5 font-bold transition-colors lg:text-[max(15px,round(calc(var(--s)*20px),1px))] lg:leading-[max(20px,round(calc(var(--s)*26px),2px))] hover:text-blue focus-visible:text-blue"
                >
                  {item.value}
                </a>
              </li>
            ))}
          </ul>

          {/* Map: static until the visitor opts in, then interactive Google map */}
          <div className="flex flex-1 flex-col" data-reveal="fade" style={revealDelay(400)}>
            <ContactMap className="flex-1" />
          </div>
        </div>

        {/* Form column */}
        <div className="min-w-0" data-reveal style={revealDelay(200)}>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
