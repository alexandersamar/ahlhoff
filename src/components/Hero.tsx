import Image from "next/image";
import Button from "@/components/Button";
import { revealDelay } from "@/lib/reveal";

type InfoItem = {
  title: string;
  text: string;
  icon: string;
  rating?: boolean;
};

const INFO: InfoItem[] = [
  { title: "Standort Berlin", text: "Bundesweit für Sie da", icon: "/images/hero/icon-location.svg" },
  { title: "Holding & Optimierung", text: "Strukturen gezielt gestalten", icon: "/images/hero/icon-layers.svg" },
  { title: "Persönliche Beratung", text: "Direkt auf Augenhöhe", icon: "/images/hero/icon-user.svg" },
  { title: "4.9/5", text: "5 von 5 Sternen", icon: "/images/hero/icon-star.svg", rating: true },
];

function InfoIcon({ item }: { item: InfoItem }) {
  if (item.rating) {
    // Star asset is exported upside-down in Figma and flipped there (rotate 180 + flip X)
    return (
      <span className="relative grid size-[30px] shrink-0 place-items-center overflow-clip">
        <Image src={item.icon} alt="" width={29.7422} height={28.5446} className="-scale-y-100" />
      </span>
    );
  }
  return <Image src={item.icon} alt="" width={30} height={30} className="shrink-0" />;
}

function Background() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* blurred office photo, 30% */}
      <div className="absolute inset-x-0 top-0 h-[113.6%] animate-hero-zoom opacity-30 motion-reduce:animate-none">
        <Image src="/images/hero/bg.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
      </div>
      {/* top fade under the header */}
      <div className="absolute inset-x-0 top-0 h-[300px] bg-linear-to-b from-light to-light/0" />
      <div className="absolute inset-0 bg-light/60" />
      {/* soft light spot behind the headline */}
      <div className="absolute top-[calc(var(--s)*210px)] left-[13%] size-[calc(var(--s)*800px)] rounded-full bg-light opacity-80 blur-[calc(var(--s)*250px)]" />
    </div>
  );
}

/** Portrait composition: frame border + office photo + team cut-out. Box ratio 720×980 (Figma). */
function Portrait() {
  return (
    <div className="relative aspect-[720/980] w-full" data-reveal="fade" style={revealDelay(200)}>
      <Image
        src="/images/hero/img-border.svg"
        alt=""
        width={720}
        height={530}
        className="absolute top-[8.163%] left-0 h-[54.082%] w-full lg:hidden"
      />
      {/* office photo, cropped (desktop: DesktopFrame) */}
      <div className="absolute top-[10.204%] left-[2.778%] h-1/2 w-[94.444%] overflow-hidden lg:hidden">
        <div className="absolute top-[-55.97%] left-[-38.14%] h-[286.58%] w-[166.39%]">
          <Image src="/images/hero/office.jpg" alt="" fill priority sizes="(min-width: 1024px) 1150px, 160vw" />
        </div>
      </div>
      {/* team cut-out */}
      <div className="absolute top-0 left-[5.556%] h-full w-[88.889%] overflow-hidden">
        <div className="absolute top-[-17.78%] left-[-43.65%] h-[143.29%] w-[176.79%]">
          <Image
            src="/images/hero/team.png"
            alt="Das Team der Dr. Ahlhoff GmbH"
            fill
            priority
            sizes="(min-width: 1024px) 1150px, 160vw"
          />
        </div>
      </div>
    </div>
  );
}

/**
 * Desktop: corner frame + office photo as tall as the text column (they share its grid row), so the frame's corners
 * line up with the text on every step. The frame SVG is drawn as a border-image: the 40px corners keep their shape,
 * only the empty sides stretch. The photo keeps its 20px inset and Figma crop (anchored at the top, no distortion).
 * The team cut-out stays in Portrait (painted above this).
 */
function DesktopFrame() {
  return (
    <div
      aria-hidden
      className="relative hidden w-[calc(var(--s)*720px)] justify-self-end lg:col-start-1 lg:row-start-1 lg:mb-[calc(var(--s)*40px)] lg:block"
      data-reveal="fade"
      style={revealDelay(200)}
    >
      <div
        className="absolute inset-0"
        style={{
          borderStyle: "solid",
          borderWidth: "calc(var(--s) * 40px)",
          borderImage: "url(/images/hero/img-border.svg) 40 / calc(var(--s) * 40px)",
        }}
      />
      <div className="absolute inset-[calc(var(--s)*20px)] overflow-hidden">
        {/* Figma crop of the 680×490 box: image 166.39% wide, offset −38.14% / −274px */}
        <div className="absolute top-[calc(var(--s)*-274.25px)] left-[-38.14%] aspect-[1131.45/1404.24] w-[166.39%]">
          <Image src="/images/hero/office.jpg" alt="" fill priority sizes="(min-width: 1024px) 1150px, 160vw" />
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-light" aria-labelledby="hero-title">
      <Background />

      <div className="container-site relative">
        {/* Desktop sizes scale with the stepped container (--s = container / 1420, see globals.css): 1420 → 1180 → 960 */}
        <div className="relative flex flex-col pt-[140px] pb-12 md:pt-[170px] lg:grid lg:min-h-[calc(var(--s)*1110px)] lg:grid-rows-[auto_1fr] lg:pt-[calc(var(--s)*210px)] lg:pb-[calc(var(--s)*120px)]">
          {/* Text */}
          {/* text column: Figma 600px, but never wider than half the container → 600 / 590 / 480 */}
          <div className="relative z-10 flex flex-col gap-10 lg:col-start-1 lg:row-start-1 lg:mb-[calc(var(--s)*40px)] lg:max-w-[min(600px,calc(var(--site-w)/2))] xl:max-2xl:max-w-[calc(var(--site-w)-var(--s)*720px-60px)] lg:gap-[calc(var(--s)*40px)]">
            <div className="flex flex-col gap-5">
              <p
                className="flex items-center gap-2 self-start border [border-image:linear-gradient(to_right,var(--color-blue),transparent)_1] px-[15px] py-[7px] text-label text-blue uppercase lg:whitespace-nowrap lg:max-xl:text-[13px] lg:max-xl:tracking-[0.03em]"
                data-reveal
              >
                <Image src="/images/hero/circle.svg" alt="" width={6} height={6} className="shrink-0" />
                Steuerberatungsgesellschaft · Berlin-Charlottenburg
              </p>
              <h1
                id="hero-title"
                className="font-display text-display font-bold uppercase"
                data-reveal
                style={revealDelay(100)}
              >
                Proaktive Steuerberatung, <br />
                die <span className="text-blue">mitdenkt</span>
              </h1>
              <p className="text-lead" data-reveal style={revealDelay(200)}>
                Wir begleiten wachstumsorientierte Unternehmer bei Buchhaltung, Jahresabschluss, Steuergestaltung
                und strategischen Entscheidungen - deutschlandweit.
              </p>
            </div>

            {/* 1180 step: the column is narrowed to keep 60px to the photo, so the buttons drop their min widths and
                take 24px side padding to stay on one row */}
            <div className="flex flex-col gap-[10px] sm:flex-row sm:flex-wrap" data-reveal style={revealDelay(300)}>
              <Button href="#kontakt" className="sm:min-w-[320px] sm:flex-1 xl:max-2xl:min-w-0 xl:max-2xl:px-[24px]">
                Erstgespräch vereinbaren
              </Button>
              <Button href="#leistungen" variant="outline" className="sm:min-w-[250px] xl:max-2xl:min-w-0 xl:max-2xl:px-[23px]">
                Unsere Leistungen
              </Button>
            </div>
          </div>

          <DesktopFrame />

          {/* Portrait — absolute on desktop, anchored to the section bottom */}
          <div className="relative mx-auto mt-12 w-full max-w-[520px] lg:absolute lg:right-0 lg:bottom-0 lg:mt-0 lg:w-[calc(var(--s)*720px)] lg:max-w-none">
            <Portrait />
          </div>

          {/* Info bar — pinned 120px above the section bottom on desktop (Figma: top 894, 96px tall, section 1110) */}
          <ul
            className="relative z-10 -mt-24 grid grid-cols-1 overflow-clip border border-white/20 bg-blue/80 backdrop-blur-glass sm:grid-cols-2 lg:row-start-2 lg:mt-auto lg:flex lg:self-end"
            data-reveal
            style={revealDelay(400)}
          >
            {INFO.map((item, i) => (
              <li
                key={item.title}
                className={`flex flex-1 items-start gap-[10px] border-white/10 px-[30px] py-5 lg:px-[calc(var(--s)*30px)] ${
                  i > 0 ? "border-t sm:border-t-0" : ""
                } ${i % 2 === 0 ? "sm:border-r" : ""} ${i > 1 ? "sm:border-t" : ""} lg:border-t-0 lg:border-r ${
                  i === INFO.length - 1 ? "lg:border-r-0" : ""
                }`}
              >
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <p className="text-h4 font-light text-white lg:text-[max(18px,round(calc(var(--s)*24px),1px))] lg:leading-[max(22px,round(calc(var(--s)*30px),2px))]">{item.title}</p>
                  {item.rating ? (
                    // Figma sets "★★★★★" as text in a glyph Hanken Grotesk doesn't have, so browsers would fall back to
                    // a different font — the outlined Figma export is used instead, at its offset in the 87×20 text box.
                    <p className="h-5" role="img" aria-label="5 von 5 Sternen">
                      <Image
                        src="/images/hero/stars.svg"
                        alt=""
                        width={85}
                        height={15}
                        className="relative top-[1.33px] left-[0.92px]"
                      />
                    </p>
                  ) : (
                    <p className="font-light text-white/60">{item.text}</p>
                  )}
                </div>
                <InfoIcon item={item} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
