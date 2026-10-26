import Image from "next/image";
import type { ReactNode } from "react";
import CornerFrame from "@/components/CornerFrame";
import Button from "@/components/Button";
import HeroParallax from "@/components/HeroParallax";
import InfoBar, { HERO_INFO, HERO_INFO_EN, type InfoItem } from "@/components/InfoBar";
import type { Locale } from "@/lib/i18n";
import { revealDelay } from "@/lib/reveal";

/** Also the background of the sub-page heroes (PageHero). */
export function Background({ priority = true }: { priority?: boolean } = {}) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* blurred office photo, 30% */}
      <div className="absolute inset-x-0 top-0 h-[113.6%] animate-hero-zoom opacity-30 motion-reduce:animate-none">
        <Image src="/images/hero/bg.jpg" alt="" fill priority={priority} sizes="100vw" className="object-cover" />
      </div>
      {/* top fade under the header */}
      <div className="absolute inset-x-0 top-0 h-[300px] bg-linear-to-b from-light to-light/0" />
      <div className="absolute inset-0 bg-light/60" />
      {/* soft light spot behind the headline */}
      <div className="absolute top-[calc(var(--s)*210px)] left-[13%] size-[calc(var(--s)*800px)] rounded-full bg-light opacity-80 blur-[calc(var(--s)*250px)]" />
    </div>
  );
}

/**
 * The two hero images — an office photo and the cut-out of the same people, sharing one image frame so they line up —
 * with their crop classes. `home`: the homepage pair (untouched). `about` (Über uns only, client's pick): the photo
 * pair the client placed in Figma 9458:2067 / 9458:2070 — image frame 1109.6×1377 at −234.2/−238.6 from the corner
 * frame's top left (Figma's two fills differ by ~1px; averaged); desktop clip box 808 wide, 44 left of the frame and 100
 * above it (hp units: 1 Figma px = hp / 720).
 */
const PHOTOS = {
  home: {
    office: "/images/hero/office.jpg",
    team: "/images/hero/team.png",
    alt: { de: "Das Team der Dr. Ahlhoff GmbH", en: "The team of Dr. Ahlhoff GmbH" },
    // Figma (updated): 680×484 at 20/100 in the 720×980 box; crop unchanged (image 1131×1404 at −259/−274)
    officeCrop: "top-[-56.66%] left-[-38.14%] h-[290.13%] w-[166.39%]",
    teamBox: "top-0 left-[5.556%] h-full w-[88.889%]",
    teamCrop: "top-[-17.78%] left-[-43.65%] h-[143.29%] w-[176.79%] lg:top-[calc(var(--hp)*-0.24201)] lg:h-[calc(var(--hp)*1.95033)]",
    desktopCrop: "top-[-17.78%] left-[-33.25%] h-[143.29%] w-[157.15%]",
  },
  about: {
    // Figma's full-size fills (3300×4096) at 2200 wide — the frame shows ~1110 CSS px, so 2× screens stay sharp
    office: "/images/ueber-uns/hero-office.jpg",
    team: "/images/ueber-uns/hero-team.webp",
    alt: { de: "Karsten Ahlhoff und Dr. Lars Hemling", en: "Karsten Ahlhoff and Dr. Lars Hemling" },
    officeCrop: "top-[-53.43%] left-[-37.382%] h-[284.504%] w-[163.176%]",
    teamBox: "inset-0 lg:top-[calc(var(--hp)*-0.027778)] lg:left-[calc(var(--hp)*-0.061111)] lg:w-[calc(var(--hp)*1.122222)]",
    teamCrop:
      "top-[-16.184%] left-[-32.528%] h-[140.51%] w-[154.111%] lg:top-[calc(var(--hp)*-0.1925)] lg:left-[calc(var(--hp)*-0.264167)] lg:h-[calc(var(--hp)*1.9125)] lg:w-[calc(var(--hp)*1.541111)]",
    desktopCrop: "top-[-16.184%] left-[-32.528%] h-[140.51%] w-[154.111%]",
  },
};
type HeroPhotos = (typeof PHOTOS)["home"];

/** Portrait composition: frame border + office photo + team cut-out. Box ratio 720×980 (Figma). */
function Portrait({ photos, locale }: { photos: HeroPhotos; locale: Locale }) {
  return (
    <div className="relative aspect-[720/980] w-full lg:aspect-auto lg:h-full" data-reveal="fade" data-reveal-mobile-only style={revealDelay(200)}>
      <CornerFrame className="absolute top-[8.163%] left-0 h-[54.082%] w-full lg:hidden" />
      {/* office photo, cropped (desktop: DesktopPhoto) */}
      <div className="absolute top-[10.204%] left-[2.778%] h-[49.388%] w-[94.444%] overflow-hidden lg:hidden">
        <div className={`absolute ${photos.officeCrop}`}>
          <Image src={photos.office} alt="" fill priority sizes="(min-width: 1024px) 1150px, 160vw" />
        </div>
      </div>
      {/* team cut-out — below lg the figures run on past the box (behind the info boxes) to the section bottom,
          which clips them, instead of stopping at the box edge */}
      <div className={`absolute ${photos.teamBox} lg:overflow-hidden`}>
        <div className={`absolute ${photos.teamCrop}`} data-parallax>
          <Image
            src={photos.team}
            alt={photos.alt[locale]}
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
 * text on every step (Figma: 720×524 at the text's 210…734). CornerFrame: 40px (scaled) corners, always 1px lines.
 */
function DesktopFrame() {
  return (
    <div
      aria-hidden
      className="relative hidden w-[calc(var(--s)*720px)] justify-self-end lg:col-start-1 lg:row-start-1 lg:block"
      data-reveal="fade"
      style={revealDelay(200)}
    >
      <CornerFrame className="absolute inset-0" />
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
function DesktopPhoto({ photos }: { photos: HeroPhotos }) {
  return (
    <div aria-hidden className="hidden h-full lg:block" style={{ clipPath: "inset(calc(var(--s) * 20px))" }}>
      <div className="absolute top-[calc(190px-var(--hp)/9)] right-[calc((var(--s)*720px-var(--hp))/2)] aspect-[720/980] w-(--hp) 2xl:top-[130px]">
        <div className={`absolute ${photos.desktopCrop}`} data-parallax>
          <Image src={photos.office} alt="" fill priority sizes="1150px" />
        </div>
      </div>
    </div>
  );
}

/**
 * Homepage first screen. Über uns reuses it (client's pick: "exactly like the homepage") with its own texts, buttons and
 * `photos="about"`; every prop defaults to the homepage content.
 */
export default function Hero({
  chip,
  title,
  intro,
  actions,
  photos = "home",
  info,
  locale = "de",
}: {
  chip?: ReactNode;
  title?: ReactNode;
  intro?: ReactNode;
  actions?: ReactNode;
  photos?: keyof typeof PHOTOS;
  info?: InfoItem[];
  locale?: Locale;
} = {}) {
  const en = locale === "en";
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
                {chip ?? (
                  <span>
                    {en ? "Tax consultancy" : "Steuerberatungsgesellschaft"}
                    <span className="max-sm:hidden"> · </span>
                    <br className="sm:hidden" />
                    Berlin-Charlottenburg
                  </span>
                )}
              </p>
              <h1
                id="hero-title"
                className="font-display text-display font-bold uppercase max-lg:text-center"
                data-reveal
                style={revealDelay(100)}
              >
                {title ?? (
                  en ? (
                    <>
                      Proactive tax advice <br />
                      that <span className="text-blue">thinks ahead</span>
                    </>
                  ) : (
                    <>
                      Proaktive Steuerberatung, <br />
                      die <span className="text-blue">mitdenkt</span>
                    </>
                  )
                )}
              </h1>
              <p className="text-lead max-lg:text-center max-xl:text-[16px] max-xl:leading-[24px]" data-reveal style={revealDelay(200)}>
                {intro ??
                  (en
                    ? "We support growth-oriented entrepreneurs with bookkeeping, annual financial statements, tax planning and strategic decisions — across Germany."
                    : "Wir begleiten wachstumsorientierte Unternehmer bei Buchhaltung, Jahresabschluss, Steuergestaltung und strategischen Entscheidungen - deutschlandweit.")}
              </p>
            </div>

            {/* The column is narrowed to keep 60px (1180 step) / 40px (960 step) to the photo; the buttons drop their min
                widths and tighten (1180: 24px side padding; 960: 15px text, 50px high, 16px padding) to stay on one row;
                on the 660 step: the 1180 size (18/30, 60 high, 24px side padding); phones 16/20, 30px padding; centred at their own width */}
            <div className="flex flex-wrap justify-center gap-[10px] max-md:flex-col max-md:items-center lg:flex-nowrap lg:justify-start" data-reveal style={revealDelay(300)}>
              {actions ?? (
                <>
                <Button href="#kontakt" className="max-lg:px-[30px] max-xl:text-[15px] max-xl:leading-[20px] max-md:text-[16px] md:max-lg:px-[24px] md:max-lg:text-[18px] md:max-lg:leading-[30px] lg:flex-1 lg:max-xl:px-[16px] xl:max-2xl:px-[24px] 2xl:min-w-[320px]">
                  {en ? "Book a consultation" : "Erstgespräch vereinbaren"}
                </Button>
                <Button href="#leistungen" variant="outline" className="max-lg:px-[29px] max-xl:text-[15px] max-xl:leading-[20px] max-md:text-[16px] md:max-lg:px-[23px] md:max-lg:text-[18px] md:max-lg:leading-[30px] lg:max-xl:px-[15px] xl:max-2xl:px-[23px] 2xl:min-w-[250px]">
                  {en ? "Our services" : "Unsere Leistungen"}
                </Button>
                </>
              )}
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
            <DesktopPhoto photos={PHOTOS[photos]} />
            <HeroParallax />

            {/* Portrait — absolute on desktop: --hp wide (720 scaled; 792 on the 960 step so the shoes drop below the section),
                centred over the frame, heads 80 (scaled) above the text/frame top, running to the section bottom */}
            <div className="relative mx-auto mt-10 w-full md:mt-12 lg:absolute lg:top-[calc(190px-var(--hp)/9)] lg:right-[calc((var(--s)*720px-var(--hp))/2)] lg:bottom-0 lg:mt-0 lg:w-(--hp) lg:max-w-none 2xl:top-[130px]">
              <Portrait photos={PHOTOS[photos]} locale={locale} />
            </div>
          </div>

          {/* Info bar (below lg: 100px below the frame — portrait W×1.361W, frame bottom at 62.245% → overlap 51.389%·W − 100; % margins resolve against the width) — pinned 120px above the section bottom on desktop (Figma: top 894, 96px tall, section 1110) */}
          <InfoBar items={info ?? (en ? HERO_INFO_EN : HERO_INFO)} className="-mt-[calc(51.389%-100px)] lg:row-start-2 lg:mt-[100px] 2xl:mt-[160px]" style={revealDelay(400)} />
        </div>
      </div>
    </section>
  );
}
