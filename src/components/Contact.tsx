import ContactForm from "@/components/ContactForm";
import ContactMap, { MAPS_URL } from "@/components/ContactMap";
import SectionHeading from "@/components/SectionHeading";
import { phoneLabel } from "@/lib/firm";
import type { Locale } from "@/lib/i18n";
import { revealDelay } from "@/lib/reveal";

// width: Figma item width on the 1420 container, so justify-between lands on the exact Figma x positions
// (below 1536 the items keep their natural width; phones: stacked)
const INFO = [
  { label: { de: "Telefon:", en: "Phone:" }, value: "(030) 306985-0", href: "tel:+49303069850", width: "2xl:w-[122px]" },
  { label: { de: "Email:", en: "E-mail:" }, value: "email@ahlhoff.de", href: "mailto:email@ahlhoff.de", width: "2xl:w-[142px]" },
  {
    label: { de: "Adresse:", en: "Address:" },
    // 960 step: the 450px column fits all three in a row only with the address on two lines
    value: (
      <>
        Kaiserdamm 31,
        <br className="hidden lg:max-xl:inline" /> 14057 Berlin
      </>
    ),
    href: MAPS_URL,
    external: true,
    width: "2xl:w-[239px]",
  },
];

/** Contact section (Figma "contacts" 9403:6413): title, contact details, map + 2-step callback form. */
/** `number`: eyebrow number ("06" on the homepage); `null` hides it (sub-pages). */
export default function Contact({ number = "06", locale = "de" }: { number?: string | null; locale?: Locale } = {}) {
  const en = locale === "en";
  return (
    <section id="kontakt" aria-labelledby="kontakt-title" className="scroll-mt-header pt-[calc(var(--vs)*60px)] pb-[calc(var(--vs)*120px)] max-md:pb-5">
      {/* Desktop sizes scale with the stepped container (--s = container / 1420, see globals.css): 1420 → 1180 → 960 */}
      <div className="container-site grid gap-5 md:gap-10 lg:grid-cols-2 lg:gap-[60px] 2xl:gap-[120px]">
        {/* Text column */}
        <div className="flex min-w-0 flex-col gap-5 md:gap-10">
          <SectionHeading
            id="kontakt-title"
            number={number ?? undefined}
            eyebrow={en ? "Contact" : "Kontakt"}
            align="lg-left"
            // Figma "title" 9403:6426: 20px gaps, Light intro; below lg centred with 10px gaps like the other sections
            gap="lg-20"
            introWeight="light"
            title={
              en ? (
                <>
                  Ready for a <br className="hidden lg:inline" />
                  first <span className="text-blue">conversation?</span>
                </>
              ) : (
                <>
                  {/* forced break only from lg (two-column layout); below the title wraps naturally */}
                  Bereit für ein <br className="hidden lg:inline" />
                  erstes <span className="text-blue">Gespräch?</span>
                </>
              )
            }
            intro={
              <>
                {en ? "Write to us or give us a call." : "Schreiben Sie uns oder rufen Sie direkt an."}
                <br />
                <span className="font-semibold text-dark">{en ? "We will get back to you within 24 hours." : "Wir melden uns innerhalb von 24 Stunden."}</span>
              </>
            }
          />

          <ul className="flex flex-wrap justify-between gap-x-10 gap-y-5 max-md:mt-5 max-md:flex-col max-md:items-center max-md:gap-y-[10px] max-md:text-center" data-reveal style={revealDelay(300)}>
            {INFO.map((item) => (
              <li key={item.label.de} className={`flex flex-col whitespace-nowrap ${item.width}`}>
                <span className="text-body leading-[26px] tracking-[-0.03em] text-dark/60">{item.label[locale]}</span>
                <a
                  href={item.href}
                  {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="text-[18px] leading-[24px] font-bold tracking-[-0.05em] transition-colors hover:text-blue focus-visible:text-blue 2xl:text-[20px] 2xl:leading-[26px]"
                >
                  {item.href.startsWith("tel:") ? phoneLabel(locale) : item.value}
                </a>
              </li>
            ))}
          </ul>

          {/* Map: static until the visitor opts in, then interactive Google map */}
          <div className="flex flex-1 flex-col max-md:mt-5" data-reveal="fade" style={revealDelay(400)}>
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
