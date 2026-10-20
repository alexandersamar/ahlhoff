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
      <span className="relative grid size-[30px] shrink-0 place-items-center overflow-clip lg:max-xl:size-6">
        <Image src={item.icon} alt="" width={29.7422} height={28.5446} className="-scale-y-100 lg:max-xl:h-[22.84px] lg:max-xl:w-[23.79px]" />
      </span>
    );
  }
  return <Image src={item.icon} alt="" width={30} height={30} className="shrink-0 lg:max-xl:size-6" />; // 24px on the 960 step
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
    <div className="relative aspect-[720/980] w-full lg:aspect-auto lg:h-full" data-reveal="fade" data-reveal-mobile-only style={revealDelay(200)}>
      <Image
        src="/images/hero/img-border.svg"
        alt=""
        width={720}
        height={530}
        className="absolute top-[8.163%] left-0 h-[54.082%] w-full lg:hidden"
      />
      {/* office photo, cropped (desktop: DesktopPhoto) */}
      <div className="absolute top-[10.204%] left-[2.778%] h-[49.388%] w-[94.444%] overflow-hidden lg:hidden">
        {/* Figma (updated): 680×484 at 20/100 in the 720×980 box; crop unchanged (image 1131×1404 at −259/−274) */}
        <div className="absolute top-[-56.66%] left-[-38.14%] h-[290.13%] w-[166.39%]">
          <Image src="/images/hero/office.jpg" alt="" fill priority sizes="(min-width: 1024px) 1150px, 160vw" />
        </div>
      </div>
      {/* team cut-out — below lg the figures run on past the box (behind the info boxes) to the section bottom,
          which clips them, instead of stopping at the box edge */}
      <div className="absolute top-0 left-[5.556%] h-full w-[88.889%] lg:overflow-hidden">
        <div className="absolute top-[-17.78%] left-[-43.65%] h-[143.29%] w-[176.79%] lg:top-[calc(var(--hp)*-0.24201)] lg:h-[calc(var(--hp)*1.95033)]">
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
 * Desktop: the corner frame as tall as the text column (they share its grid row), so its corners line up with the
 * text on every step (Figma: 720×524 at the text's 210…734). Drawn as a border-image of the Figma SVG: the 40px corners
 * keep their shape, only the empty sides stretch. Photo + cut-out stay in Portrait.
 */
function DesktopFrame() {
  return (
    <div
      aria-hidden
      className="relative hidden w-[calc(var(--s)*720px)] justify-self-end lg:col-start-1 lg:row-start-1 lg:block"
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
    </div>
  );
}

/**
 * Desktop office photo. The image sits in Portrait's coordinates (80px above the text top, the same geometry as
 * the team cut-out — Figma gives both images the identical 1131×1404 frame), so the people in it stay exactly behind
 * the cut-out. It is clipped to the corner frame minus 20px: this element shares the text's grid cell like
 * DesktopFrame and clips with clip-path (it stays `static`, so the image's containing block is the hero grid — clip-path
 * still clips it, overflow wouldn't).
 */
function DesktopPhoto() {
  return (
    <div aria-hidden className="hidden h-full lg:block" style={{ clipPath: "inset(calc(var(--s) * 20px))" }}>
      <div className="absolute top-[calc(190px-var(--hp)/9)] right-[calc((var(--s)*720px-var(--hp))/2)] aspect-[720/980] w-(--hp) 2xl:top-[130px]">
        <div className="absolute top-[-17.78%] left-[-33.25%] h-[143.29%] w-[157.15%]">
          <Image src="/images/hero/office.jpg" alt="" fill priority sizes="1150px" />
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
        <div className="relative flex flex-col pt-[110px] pb-5 md:pt-[140px] md:pb-[60px] lg:grid lg:grid-rows-[auto_auto] lg:pt-[190px] lg:[--hp:calc(var(--s)*720px)] lg:max-xl:[--hp:calc(var(--s)*792px)] lg:pb-[100px] 2xl:pt-[210px] 2xl:pb-[120px]">
          {/* Text */}
          {/* text column: Figma 600px, but never wider than half the container → 600 / 590 / 480 */}
          <div className="relative z-10 flex flex-col gap-[30px] lg:col-start-1 lg:row-start-1 lg:max-w-[min(600px,calc(var(--site-w)/2))] lg:max-xl:max-w-[calc(var(--site-w)-var(--s)*720px-40px)] xl:max-2xl:max-w-[calc(var(--site-w)-var(--s)*720px-60px)] lg:gap-[calc(var(--s)*40px)]">
            <div className="flex flex-col gap-5">
              <p
                className="flex items-center gap-2 self-start border max-lg:self-center max-lg:justify-center max-lg:text-center [border-image:linear-gradient(to_right,var(--color-blue),transparent)_1] px-[15px] py-[7px] text-label text-blue uppercase lg:whitespace-nowrap md:max-xl:text-[13px] lg:max-xl:tracking-[0.03em]"
                data-reveal
              >
                <Image src="/images/hero/circle.svg" alt="" width={6} height={6} className="shrink-0 max-sm:hidden" />
                {/* phones: two lines (no separator) so the chip keeps its content width instead of wrapping full-width */}
                <span>
                  Steuerberatungsgesellschaft<span className="max-sm:hidden"> · </span>
                  <br className="sm:hidden" />
                  Berlin-Charlottenburg
                </span>
              </p>
              <h1
                id="hero-title"
                className="font-display text-display font-bold uppercase max-lg:text-center"
                data-reveal
                style={revealDelay(100)}
              >
                Proaktive Steuerberatung, <br />
                die <span className="text-blue">mitdenkt</span>
              </h1>
              <p className="text-lead max-lg:text-center max-xl:text-[16px] max-xl:leading-[24px]" data-reveal style={revealDelay(200)}>
                Wir begleiten wachstumsorientierte Unternehmer bei Buchhaltung, Jahresabschluss, Steuergestaltung
                und strategischen Entscheidungen - deutschlandweit.
              </p>
            </div>

            {/* The column is narrowed to keep 60px (1180 step) / 40px (960 step) to the photo; the buttons drop their min
                widths and tighten (1180: 24px side padding; 960: 15px text, 50px high, 16px padding) to stay on one row;
                on the 660 step: 960 text size, 20px side padding, centred at their own width */}
            <div className="flex flex-wrap justify-center gap-[10px] max-md:flex-col max-md:items-center lg:flex-nowrap lg:justify-start" data-reveal style={revealDelay(300)}>
              <Button href="#kontakt" className="max-lg:px-[20px] max-xl:text-[15px] max-xl:leading-[20px] lg:flex-1 lg:max-xl:px-[16px] xl:max-2xl:px-[24px] 2xl:min-w-[320px]">
                Erstgespräch vereinbaren
              </Button>
              <Button href="#leistungen" variant="outline" className="max-lg:px-[19px] max-xl:text-[15px] max-xl:leading-[20px] lg:max-xl:px-[15px] xl:max-2xl:px-[23px] 2xl:min-w-[250px]">
                Unsere Leistungen
              </Button>
            </div>
          </div>

          <DesktopFrame />

          {/* Photo group: office photo + team cut-out fade in as ONE layer (separate fades would show the people inside the
              frame through both half-transparent layers, darker than outside it). Desktop: grid item sharing the text's
              row (its height = text height, for the photo clip); `fade-group` animates opacity only, so it is no
              containing block and the absolute children still position against the hero grid. Below lg it's
              `display: contents` and Portrait reveals itself. */}
          <div
            className="contents lg:col-start-1 lg:row-start-1 lg:block lg:w-[calc(var(--s)*720px)] lg:justify-self-end"
            data-reveal="fade-group"
            style={revealDelay(200)}
          >
            <DesktopPhoto />

            {/* Portrait — absolute on desktop: --hp wide (720 scaled; 792 on the 960 step so the shoes drop below the section),
                centred over the frame, heads 80 (scaled) above the text/frame top, running to the section bottom */}
            <div className="relative mx-auto mt-10 w-full md:mt-12 lg:absolute lg:top-[calc(190px-var(--hp)/9)] lg:right-[calc((var(--s)*720px-var(--hp))/2)] lg:bottom-0 lg:mt-0 lg:w-(--hp) lg:max-w-none 2xl:top-[130px]">
              <Portrait />
            </div>
          </div>

          {/* Info bar (below lg: 100px below the frame — portrait W×1.361W, frame bottom at 62.245% → overlap 51.389%·W − 100; % margins resolve against the width) — pinned 120px above the section bottom on desktop (Figma: top 894, 96px tall, section 1110) */}
          <ul
            className="relative z-10 -mt-[calc(51.389%-100px)] grid grid-cols-1 overflow-clip border border-white/20 bg-blue/80 backdrop-blur-glass sm:grid-cols-2 lg:row-start-2 lg:mt-[100px] lg:flex 2xl:mt-[160px]"
            data-reveal
            style={revealDelay(400)}
          >
            {INFO.map((item, i) => (
              <li
                key={item.title}
                className={`flex flex-1 items-start gap-[10px] border-white/10 px-[30px] py-5 lg:px-[calc(var(--s)*30px)] ${
                  // 1 column: line above every item but the first; 2×2: above the second row ("sm:border-t-0" and
                  // "sm:border-t" on one element would conflict, so each item gets exactly one of them)
                  i === 1 ? "border-t sm:border-t-0" : i > 1 ? "border-t" : ""
                } ${i % 2 === 0 ? "sm:border-r" : ""} lg:border-t-0 lg:border-r ${
                  i === INFO.length - 1 ? "lg:border-r-0" : ""
                }`}
              >
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <p className="text-[max(18px,round(calc(var(--ts)*24px),1px))] leading-[max(22px,round(calc(var(--ts)*30px),2px))] font-light tracking-[-0.05em] text-white">{item.title}</p>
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
