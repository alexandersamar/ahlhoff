import Image from "next/image";
import type { ReactNode } from "react";
import Breadcrumbs from "@/components/Breadcrumbs";
import CornerFrame from "@/components/CornerFrame";
import { Background } from "@/components/Hero";
import type { PageLink } from "@/lib/routes";
import { revealDelay } from "@/lib/reveal";

type PageHeroProps = {
  /** breadcrumb trail; the first item is the home page, the last the current page */
  crumbs: PageLink[];
  eyebrow: string;
  /** H1 content; accent words in <span className="text-blue"> */
  title: ReactNode;
  intro?: ReactNode;
  /** buttons / links under the intro */
  actions?: ReactNode;
  /** optional photo on the right (desktop) / under the text (mobile), framed like the homepage photos */
  image?: { src: string; alt: string };
  /** extra content under the intro (e.g. article meta) */
  children?: ReactNode;
};

/**
 * First screen of every sub-page — the homepage hero's language in a compact form: the same blurred office
 * background, breadcrumbs, eyebrow, Barlow H1 (h2 scale), lead text and optional buttons / framed photo.
 * Vertical rhythm like the hero: header + 100 / 80 / 80 / 60 / 40 above the content. Centred below lg.
 */
export default function PageHero({ crumbs, eyebrow, title, intro, actions, image, children }: PageHeroProps) {
  return (
    <section aria-labelledby="page-title" className="relative overflow-hidden bg-light">
      <Background />
      <div
        className={`relative container-site grid items-center gap-10 pt-[110px] pb-[calc(var(--vs)*100px)] md:pt-[140px] lg:pt-[190px] 2xl:pt-[210px] ${
          image ? "lg:grid-cols-[minmax(0,1fr)_calc(var(--s)*600px)] lg:gap-10 xl:gap-[60px] 2xl:gap-[100px]" : ""
        }`}
      >
        <div className={`flex flex-col gap-5 max-lg:items-center max-lg:text-center ${image ? "" : "max-w-[900px]"}`}>
          <Breadcrumbs items={crumbs} className="mb-[10px]" />
          <p className="flex items-center gap-[10px] text-label font-bold text-blue uppercase" data-reveal>
            <span aria-hidden className="h-px w-5 bg-current" />
            {eyebrow}
          </p>
          <h1 id="page-title" className="font-display text-h2 font-bold uppercase" data-reveal style={revealDelay(100)}>
            {title}
          </h1>
          {intro && (
            <div className="max-w-[760px] text-lead tracking-[-0.03em] text-dark/80 max-xl:text-[16px] max-xl:leading-[24px]" data-reveal style={revealDelay(200)}>
              {intro}
            </div>
          )}
          {children}
          {actions && (
            <div className="mt-[10px] flex flex-wrap gap-[10px] max-lg:justify-center" data-reveal style={revealDelay(300)}>
              {actions}
            </div>
          )}
        </div>

        {image && (
          <div className="relative mx-auto aspect-[600/440] w-full max-w-[600px] lg:max-w-none" data-reveal="fade" style={revealDelay(200)}>
            <CornerFrame className="absolute inset-0" />
            <div className="absolute inset-[calc(var(--s)*20px)] overflow-hidden max-lg:inset-5" data-reveal="curtain">
              <Image src={image.src} alt={image.alt} fill priority sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
