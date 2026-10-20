import Image from "next/image";
import Button from "@/components/Button";
import SectionHeading from "@/components/SectionHeading";
import { revealDelay } from "@/lib/reveal";

type Step = { title: string; text: string };

const STEPS: Step[] = [
  {
    title: "Kostenloses Erstgespräch & Bestandsaufnahme",
    text: "Unverbindliche Analyse der aktuellen Situation.",
  },
  {
    title: "Wir übernehmen die Kommunikation mit dem bisherigen Steuerberater",
    text: "Mandatsübernahmeersuchen – keine Mehrarbeit für den Mandanten.",
  },
  {
    title: "Reibungslose Datenübernahme über DATEV",
    text: "Revisionssicherer Rechenzentrumswechsel.",
  },
  {
    title: "Digitales Onboarding",
    text: "Vollmachten, Online-Zugänge und Belegerfassung per App sowie Schnittstellen zu PayPal etc. werden eingerichtet.",
  },
  {
    title: "Nahtlose Weiterführung",
    text: "Keine Frist wird verpasst, laufende Buchhaltung ohne Lücke.",
  },
];

/** Number bubble + connector arrow that stretches to the height of the step card. */
function StepMarker({ index }: { index: number }) {
  return (
    <div aria-hidden className="flex shrink-0 flex-col items-center self-stretch">
      <span className="relative -mb-[10px] flex size-14 items-center justify-center rounded-full border border-blue/40 bg-linear-to-b from-white/10 to-white/[0.03] bg-origin-border text-[26px] leading-none font-bold tracking-[-0.05em] text-blue backdrop-blur-glass sm:size-20 sm:text-step-number lg:-mb-[calc(var(--s)*10px)] lg:size-[calc(var(--s)*80px)] md:text-[max(26px,round(calc(var(--ts)*34px),1px))] md:leading-[max(32px,round(calc(var(--ts)*40px),2px))]" data-reveal="left" style={revealDelay(index * 80)}>
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className="flex min-h-[28px] flex-1 flex-col items-center" data-reveal="fade" style={revealDelay(index * 80 + 120)}>
        {/* connector line (Figma: 1.5px blue stroke, round caps) */}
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
    </div>
  );
}

function Steps() {
  return (
    <div className="flex flex-col gap-10 lg:gap-[calc(var(--s)*40px)]">
      <ol className="flex flex-col gap-[10px] lg:gap-[calc(var(--s)*10px)]">
        {STEPS.map((step, i) => (
          <li key={step.title} className="flex gap-3 sm:gap-5 lg:gap-[calc(var(--s)*20px)]">
            {/* reveal sits on the bubble, the connector and the blurred card themselves: a fading ancestor would be a backdrop root and
                the card's blur would only switch on after the animation */}
            <StepMarker index={i} />
            {/* Figma: 1px INSIDE stroke blue 60% → 20% (border-image, no radius) over a white → white 60% fill; both to bottom over the item height (fill spans the stroke area → bg-origin-border); background blur 30 */}
            <div className="flex min-w-0 flex-1 flex-col justify-center gap-[10px] border [border-image:linear-gradient(to_bottom,color-mix(in_srgb,var(--color-blue)_60%,transparent),color-mix(in_srgb,var(--color-blue)_20%,transparent))_1] bg-linear-to-b from-white to-white/60 bg-origin-border px-[19px] py-[19px] shadow-3 backdrop-blur-glass sm:px-[29px] lg:gap-[calc(var(--s)*10px)] lg:px-[calc(var(--s)*30px-1px)] lg:py-[calc(var(--s)*20px-1px)]"
              data-reveal="left"
              style={revealDelay(i * 80 + 60)}
            >
              <h3 className="text-h5 font-extrabold md:text-[max(18px,round(calc(var(--ts)*20px),1px))] md:leading-[max(22px,round(calc(var(--ts)*26px),2px))]">{step.title}</h3>
              <p className="leading-[26px] tracking-[-0.03em] text-dark/60">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="flex flex-col gap-[10px] sm:flex-row lg:max-2xl:flex-col">
        <div className="flex sm:flex-1" data-reveal style={revealDelay(400)}>
          <Button href="#kontakt" className="flex-1 text-center">
            Jetzt Beratungsgespräch vereinbaren
          </Button>
        </div>
        <a
          href="tel:+49303069850"
          className="group/phone flex items-center justify-center gap-[10px] rounded-pill border border-blue/40 bg-blue/[0.01] px-[34px] py-[14px] text-lead leading-[30px] font-bold whitespace-nowrap text-blue backdrop-blur-glass transition-colors hover:border-red-dark/40 hover:bg-red-dark/5 hover:text-red-dark"
          data-reveal
          style={revealDelay(480)}
        >
          {/* hover icon (red-dark) cross-fades in, like ButtonArrow (Figma › information › hovers) */}
          <span className="relative size-5 shrink-0">
            <Image src="/images/process/icon-phone-hover.svg" alt="" width={20} height={20} className="absolute inset-0" />
            <Image
              src="/images/process/icon-phone.svg"
              alt=""
              width={20}
              height={20}
              className="absolute inset-0 transition-opacity group-hover/phone:opacity-0"
            />
          </span>
          (030) 306985-0
        </a>
      </div>
    </div>
  );
}

function QuoteBox() {
  return (
    <div className="flex flex-col gap-[10px] lg:gap-[calc(var(--s)*10px)]">
      {/* Photo with the cut bottom-left corner revealing a blue accent plate (Figma 680×405) */}
      <div className="relative aspect-[680/405] w-full lg:aspect-auto lg:min-h-[calc(var(--s)*340px)] lg:flex-1" data-reveal="right" style={revealDelay(150)}>
        <div className="absolute inset-y-[20px] left-[2.94%] w-[94.12%] bg-blue lg:inset-y-[calc(var(--s)*20px)]" />
        <div
          className="absolute inset-0 [clip-path:polygon(0_0,100%_0,100%_100%,min(120px,18%)_100%,0_calc(100%-min(120px,30%)))] lg:[clip-path:polygon(0_0,100%_0,100%_100%,min(calc(var(--s)*120px),18%)_100%,0_calc(100%-min(calc(var(--s)*120px),30%)))]"
          data-reveal="curtain"
        >
          <Image
            src="/images/process/karsten-ahlhoff.jpg"
            alt="Karsten Ahlhoff im Büro der Kanzlei"
            fill
            sizes="(min-width: 1024px) 680px, 100vw"
            className="object-cover"
          />
        </div>
      </div>

      <figure className="flex flex-col gap-5 bg-blue p-5 backdrop-blur-glass sm:flex-row sm:gap-[30px] sm:p-[30px] lg:gap-[calc(var(--s)*30px)] lg:p-[calc(var(--s)*30px)]" data-reveal="right" style={revealDelay(250)}>
        <Image src="/images/process/icon-quote.svg" alt="" width={54} height={40} className="h-10 w-[54px] shrink-0 self-start lg:h-[calc(var(--s)*40px)] lg:w-[calc(var(--s)*54px)]" />
        <div className="flex min-w-0 flex-1 flex-col gap-5 lg:gap-[calc(var(--s)*20px)]">
          <blockquote className="text-lg/[28px] font-light text-white italic sm:text-quote md:text-[max(18px,round(calc(var(--ts)*22px),1px))] md:leading-[max(28px,round(calc(var(--ts)*34px),2px))]">
            <p>
              Unsere Mission war von Anfang an klar: Mandanten nicht nur rechtlich zu beraten, sondern als
              strategischer Partner an ihrer Seite zu stehen — persönlich, digital und zukunftsorientiert.
            </p>
          </blockquote>
          <div aria-hidden className="h-px w-full bg-white/10" />
          <figcaption className="flex flex-col gap-1">
            <span className="text-h5 font-extrabold text-white md:text-[max(18px,round(calc(var(--ts)*20px),1px))] md:leading-[max(22px,round(calc(var(--ts)*26px),2px))]">Karsten Ahlhoff</span>
            <span className="text-xs leading-[20px] text-white/60">Geschäftsführer &amp; Steuerberater</span>
          </figcaption>
        </div>
      </figure>
    </div>
  );
}

export default function Process() {
  return (
    <section id="zusammenarbeit" aria-labelledby="zusammenarbeit-title" className="scroll-mt-header py-[60px] lg:py-[calc(var(--s)*60px)]">
      <div className="container-site flex flex-col gap-10 lg:gap-[calc(var(--s)*60px)]">
        <SectionHeading
          id="zusammenarbeit-title"
          number="04"
          weight="semibold"
          eyebrow="Kooperationsschritte"
          title={
            <>
              So arbeiten wir <span className="text-blue">zusammen</span>
            </>
          }
          intro="Einfach, transparent und strukturiert zum Ziel."
          introWeight="light"
        />

        {/* desktop steps (lg+): two columns, an evenly scaled copy of the 1420 layout (sizes × --s, see globals.css) */}
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-[calc(var(--s)*60px)]">
          <Steps />
          <QuoteBox />
        </div>
      </div>
    </section>
  );
}
