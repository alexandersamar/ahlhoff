import Image from "next/image";
import type { ReactNode } from "react";
import { phoneLabel } from "@/lib/firm";
import type { Locale } from "@/lib/i18n";
import Button from "@/components/Button";
import QuoteBox from "@/components/QuoteBox";
import SectionHeading from "@/components/SectionHeading";
import { revealDelay } from "@/lib/reveal";

export type Step = { title: string; text: string };

const STEPS: Step[] = [
  {
    title: "Kostenloses Erstgespräch und Bestandsaufnahme",
    text: "Unverbindliche Analyse der aktuellen Situation.",
  },
  {
    title: "Wir übernehmen die Kommunikation mit dem bisherigen Steuerberater",
    text: "Mandatsübernahme – keine Mehrarbeit für den Mandanten.",
  },
  {
    title: "Reibungslose Datenübernahme über DATEV",
    text: "Revisionssicherer Rechenzentrumswechsel.",
  },
  {
    title: "Digitales Onboarding",
    text: "Vollmachten, Online-Zugänge und digitale Belegerfassung sowie Schnittstellen zu PayPal etc. werden eingerichtet.",
  },
  {
    title: "Nahtlose Weiterführung",
    text: "Keine Frist wird verpasst, laufende Buchhaltung ohne Lücke.",
  },
];

const STEPS_EN: Step[] = [
  { title: "Free initial consultation and review", text: "A no-obligation analysis of your current situation." },
  { title: "We handle the communication with your previous tax adviser", text: "Taking over the mandate — no extra work for you." },
  { title: "Smooth data transfer via DATEV", text: "Audit-proof switch of the data centre." },
  { title: "Digital onboarding", text: "Powers of attorney, online access and digital receipt capture plus interfaces to PayPal etc. are set up." },
  { title: "Seamless continuation", text: "No deadline is missed, ongoing bookkeeping without gaps." },
];

/** Number bubble + connector arrow that stretches to the height of the step card (`arrow={false}`: bubble only). */
function StepMarker({ index, arrow = true }: { index: number; arrow?: boolean }) {
  return (
    <div aria-hidden className="flex shrink-0 flex-col items-center self-stretch">
      <span className="relative -mb-[10px] flex size-20 items-center justify-center rounded-full border border-blue/40 bg-linear-to-b from-white/10 to-white/[0.03] bg-origin-border text-step-number font-bold text-blue backdrop-blur-glass max-md:size-16 max-md:text-[28px] max-md:leading-8 lg:max-xl:size-16 lg:max-xl:text-[28px] lg:max-xl:leading-8" data-reveal="left" style={revealDelay(index * 80)}>
        {String(index + 1).padStart(2, "0")}
      </span>
      {arrow && (
        <span className="relative flex min-h-[28px] flex-1 flex-col items-center" data-reveal="fade" style={revealDelay(index * 80 + 120)}>
          {/* connector line (Figma: 1.5px blue stroke, round caps); drawn ABOVE the bubble — it starts 10px inside it and shows
              through its translucent fill, like Figma's layer order */}
          <span className="w-[1.5px] flex-1 rounded-full bg-blue" />
          {/* arrow svg points right in Figma and is rotated 90° */}
          <span className="relative h-[14px] w-[12px] shrink-0">
            <Image
              src="/images/process/arrow-step.svg"
              alt=""
              width={15.8107}
              height={13.5}
              className="absolute top-1/2 left-1/2 max-w-none -translate-1/2 rotate-90"
            />
          </span>
        </span>
      )}
    </div>
  );
}

function Steps({ actions, steps, locale }: { actions: boolean; steps: Step[]; locale: Locale }) {
  return (
    // min-w-0: long German words (Mandatsübernahmeersuchen) hyphenate instead of widening the column past 320 (360 phones)
    <div className="flex min-w-0 flex-col gap-5 md:gap-[30px] xl:gap-10">
      {/* without the buttons (Kontakt) the steps share the column height, so both columns end level */}
      <ol className={`flex flex-col gap-[10px] ${actions ? "" : "flex-1"}`}>
        {steps.map((step, i) => (
          <li key={step.title} className={`flex gap-5 ${actions ? "" : "flex-1"}`}>
            {/* reveal sits on the bubble, the connector and the blurred card themselves: a fading ancestor would be a backdrop root and
                the card's blur would only switch on after the animation */}
            {/* the last arrow points to the buttons — none without them */}
            <StepMarker index={i} arrow={actions || i < steps.length - 1} />
            {/* Figma: 1px INSIDE stroke blue 60% → 20% (border-image, no radius) over a white → white 60% fill; both to bottom over the item height (fill spans the stroke area → bg-origin-border); background blur 30 */}
            <div className="flex min-w-0 flex-1 flex-col justify-center gap-[10px] border [border-image:linear-gradient(to_bottom,color-mix(in_srgb,var(--color-blue)_60%,transparent),color-mix(in_srgb,var(--color-blue)_20%,transparent))_1] bg-linear-to-b from-white to-white/60 bg-origin-border px-[29px] py-[19px] shadow-3 backdrop-blur-glass lg:max-2xl:px-[23px]"
              data-reveal="left"
              style={revealDelay(i * 80 + 60)}
            >
              <h3 className="text-[18px] leading-[24px] font-extrabold tracking-[-0.05em] 2xl:text-[20px] 2xl:leading-[26px]">{step.title}</h3>
              <p className="leading-[26px] tracking-[-0.03em] hyphens-auto text-dark/60">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>

      {actions && (
        <div className="flex flex-col gap-[10px] md:flex-row lg:max-2xl:flex-col">
          {/* phones (< 768): stacked, sized like the other phone buttons (30 side padding, 16/20, 50 high);
              side by side from the 660 step (stacked again on the narrow 960 / 1180 columns) */}
          <div className="flex md:flex-1" data-reveal style={revealDelay(400)}>
            <Button href="#kontakt" className="flex-1 text-center max-md:px-[30px] max-md:text-[16px] max-md:leading-[20px]">
              {locale === "en" ? "Book a consultation" : "Erstgespräch vereinbaren"}
            </Button>
          </div>
          {/* reveal on the link itself (a will-change wrapper would hold back its backdrop blur until revealed); one transition list
              for both, so the hover colours don't inherit the reveal's 480ms delay and the reveal isn't overridden by transition-colors */}
          <a
            href="tel:+49303069850"
            className="group/phone flex items-center justify-center gap-[10px] rounded-pill border border-blue/40 bg-blue/[0.01] px-[34px] py-[14px] text-lead leading-[30px] font-bold whitespace-nowrap text-blue backdrop-blur-glass [transition:opacity_0.9s_var(--ease-out-soft)_var(--reveal-delay),transform_1.1s_var(--ease-out-soft)_var(--reveal-delay),color_var(--default-transition-duration)_var(--ease-out-soft),background-color_var(--default-transition-duration)_var(--ease-out-soft),border-color_var(--default-transition-duration)_var(--ease-out-soft)] hover:border-red-dark/40 hover:bg-red-dark/5 hover:text-red-dark max-md:px-[29px] max-md:text-[16px] max-md:leading-[20px]"
            data-reveal
            style={revealDelay(480)}
          >
            {/* hover icon (red-dark) cross-fades in, like ButtonArrow (Figma › information › hovers); the icon also rings */}
            <span className="relative size-5 shrink-0 group-hover/phone:animate-ring motion-reduce:group-hover/phone:animate-none">
              <Image src="/images/process/icon-phone-hover.svg" alt="" width={20} height={20} className="absolute inset-0" />
              <Image
                src="/images/process/icon-phone.svg"
                alt=""
                width={20}
                height={20}
                className="absolute inset-0 transition-opacity group-hover/phone:opacity-0"
              />
            </span>
            {phoneLabel(locale)}
          </a>
        </div>
      )}
    </div>
  );
}

/**
 * `number`: eyebrow number ("04" on the homepage); `null` hides it (sub-pages).
 * `actions`: the two buttons under the steps (off on the Kontakt page, where the form is right above).
 * `photo` / `photoAlt` / `photoClassName`: another photo or crop for the quote box; `withQuote={false}`: photo without the quote card.
 * `steps` / `eyebrow` / `title` / `intro`: a service's own process (service pages) instead of the homepage's onboarding steps.
 */
export default function Process({
  number = "04",
  actions = true,
  photo,
  photoAlt,
  photoClassName,
  withQuote = true,
  steps,
  eyebrow,
  title,
  intro,
  locale = "de",
}: {
  number?: string | null;
  actions?: boolean;
  photo?: string;
  photoAlt?: string;
  photoClassName?: string;
  withQuote?: boolean;
  steps?: Step[];
  eyebrow?: string;
  title?: ReactNode;
  intro?: string;
  locale?: Locale;
} = {}) {
  const en = locale === "en";
  steps ??= en ? STEPS_EN : STEPS;
  eyebrow ??= en ? "How we work" : "Kooperationsschritte";
  intro ??= en ? "Simple, transparent and structured." : "Einfach, transparent und strukturiert zum Ziel.";
  return (
    <section id="zusammenarbeit" aria-labelledby="zusammenarbeit-title" className="scroll-mt-header py-[calc(var(--vs)*60px)]">
      <div className="container-site flex flex-col gap-(--hg)">
        <SectionHeading
          id="zusammenarbeit-title"
          number={number ?? undefined}
          eyebrow={eyebrow}
          title={
            title ??
            (en ? (
              <>
                How we work <span className="text-blue">together</span>
              </>
            ) : (
              <>
                So arbeiten wir <span className="text-blue">zusammen</span>
              </>
            ))
          }
          intro={intro}
          introWeight="light"
        />

        {/* desktop steps (lg+): two columns, an evenly scaled copy of the 1420 layout (sizes × --s, see globals.css) */}
        <div className="grid gap-[60px] md:gap-20 lg:grid-cols-2 lg:gap-10 xl:gap-[60px]">
          <Steps actions={actions} steps={steps} locale={locale} />
          <QuoteBox photo={photo} alt={photoAlt} photoClassName={photoClassName} withQuote={withQuote} locale={locale} />
        </div>
      </div>
    </section>
  );
}
