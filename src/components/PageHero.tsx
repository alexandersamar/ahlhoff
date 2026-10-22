import Image from "next/image";
import type { ReactNode } from "react";
import Breadcrumbs from "@/components/Breadcrumbs";
import CornerFrame from "@/components/CornerFrame";
import { Background } from "@/components/Hero";
import InfoBar, { HERO_INFO, type InfoItem } from "@/components/InfoBar";
import type { PageLink } from "@/lib/routes";
import { revealDelay } from "@/lib/reveal";

type PageHeroProps = {
  /** breadcrumb trail (deep pages only); the first item is the home page, the last the current page */
  crumbs?: PageLink[];
  eyebrow: string;
  /** H1 content; accent words in <span className="text-blue"> */
  title: ReactNode;
  intro?: ReactNode;
  /** buttons under the intro */
  actions?: ReactNode;
  /** framed photo on the right (desktop) / under the text (mobile) */
  image?: { src: string; alt: string };
  /** own photo composition in place of the framed photo (Über uns: the homepage About block's portrait) */
  media?: ReactNode;
  /** the blue facts bar under the hero (default: the homepage facts) */
  info?: InfoItem[];
};

/**
 * Large first screen of the "landing" sub-pages (Über uns, Leistungen, service pages) — the homepage hero in a
 * smaller form: the same blurred office background, eyebrow, Barlow H1 (h2 scale), lead, buttons, a photo in the
 * corner frame and the blue info bar. Same top spacing as the homepage hero; centred below lg.
 */
export default function PageHero({ crumbs, eyebrow, title, intro, actions, image, media, info = HERO_INFO }: PageHeroProps) {
  return (
    <section aria-labelledby="page-title" className="relative overflow-hidden bg-light">
      <Background />
      {/* text/photo → info bar: 40, 100 on the 1180 / 960 steps, 160 on 1420 (homepage hero) */}
      <div className="relative container-site flex flex-col gap-10 pt-[110px] pb-5 md:pt-[140px] md:pb-[60px] lg:gap-[100px] lg:pt-[190px] lg:pb-[100px] 2xl:gap-[160px] 2xl:pt-[210px] 2xl:pb-[120px]">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_calc(var(--s)*640px)] xl:gap-[60px] 2xl:gap-[100px]">
          {/* breadcrumbs → eyebrow 20; eyebrow → H1 → intro: 10 / 10 like the homepage section titles (Leistungen); intro → buttons
              30, on the desktop steps 40 × --s */}
          <div className="flex flex-col gap-[30px] max-lg:items-center max-lg:text-center lg:gap-[calc(var(--s)*40px)]">
            <div className="flex flex-col gap-5 max-lg:items-center">
              {crumbs && <Breadcrumbs items={crumbs} />}
              <div className="flex flex-col gap-[10px] max-lg:items-center">
                <p className="flex items-center gap-[10px] text-label font-bold text-blue uppercase" data-reveal>
                  <span aria-hidden className="h-px w-5 bg-current" />
                  {eyebrow}
                </p>
                <h1 id="page-title" className="font-display text-h2 font-bold uppercase" data-reveal style={revealDelay(100)}>
                  {title}
                </h1>
                {intro && (
                  <div className="max-w-[640px] text-lead tracking-[-0.03em] text-dark/80 max-xl:text-[16px] max-xl:leading-[24px]" data-reveal style={revealDelay(200)}>
                    {intro}
                  </div>
                )}
              </div>
            </div>
            {actions && (
              <div className="flex flex-wrap gap-[10px] max-md:flex-col max-md:items-center max-lg:justify-center" data-reveal style={revealDelay(300)}>
                {actions}
              </div>
            )}
          </div>

          {media ? (
            <div className="mx-auto w-full max-w-[640px] lg:max-w-none" style={revealDelay(200)}>
              {media}
            </div>
          ) : (
            image && (
              <div className="relative mx-auto aspect-[640/480] w-full max-w-[640px] lg:max-w-none" data-reveal="fade" style={revealDelay(200)}>
                <CornerFrame className="absolute inset-0" />
                <div className="absolute inset-[calc(var(--s)*20px)] overflow-hidden max-lg:inset-5" data-reveal="curtain">
                  <Image src={image.src} alt={image.alt} fill priority sizes="(min-width: 1024px) 640px, 100vw" className="object-cover" />
                </div>
              </div>
            )
          )}
        </div>

        <InfoBar items={info} style={revealDelay(400)} />
      </div>
    </section>
  );
}

type PageHeaderProps = {
  crumbs?: PageLink[];
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  /** extra content under the intro (e.g. article meta) */
  children?: ReactNode;
  /** extra classes on the inner container (page-specific spacing overrides) */
  className?: string;
  /** extra classes on the intro (e.g. a narrower max width on phones) */
  introClassName?: string;
};

/**
 * Compact first screen of the utility pages (Kontakt, Blog, Impressum, Datenschutz): no photo background — the title
 * block sits right on the page's brick pattern, centred, and the content starts right below it.
 * Top spacing = the homepage hero's (110 / 140 / 190 / 210 to the text); title → content = --hg like every section
 * heading. The following block starts with no top padding.
 */
export function PageHeader({ crumbs, eyebrow, title, intro, children, className = "", introClassName = "" }: PageHeaderProps) {
  return (
    <section aria-labelledby="page-title">
      {/* breadcrumbs → eyebrow and intro → extra content (children): 20; eyebrow → H1 → intro: 10 */}
      <div className={`container-site flex flex-col items-center gap-5 pt-[110px] pb-(--hg) text-center md:pt-[140px] lg:pt-[190px] 2xl:pt-[210px] ${className}`}>
        {crumbs && <Breadcrumbs items={crumbs} align="center" />}
        <div className="flex flex-col items-center gap-[10px]">
          <p className="flex items-center gap-[10px] text-label font-bold text-blue uppercase" data-reveal>
            <span aria-hidden className="h-px w-5 bg-current" />
            {eyebrow}
          </p>
          <h1 id="page-title" className="max-w-[1100px] font-display text-h2 font-bold uppercase" data-reveal style={revealDelay(100)}>
            {title}
          </h1>
          {intro && (
            <div className={`max-w-[760px] text-lead tracking-[-0.03em] text-dark/80 max-xl:text-[16px] max-xl:leading-[24px] ${introClassName}`} data-reveal style={revealDelay(200)}>
              {intro}
            </div>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
