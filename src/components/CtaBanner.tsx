import Image from "next/image";
import type { ReactNode } from "react";
import Button from "@/components/Button";
import { phoneLabel } from "@/lib/firm";
import type { Locale } from "@/lib/i18n";
import { routesFor } from "@/lib/routes";

/**
 * Closing call to action for pages without the full contact section (blog, articles, legal pages) — client's pick
 * "4b" from the former CTA test page: a blue box with the contact person's photo circle (Figma "photo-circle" crop), the
 * eyebrow "Ihr persönlicher Ansprechpartner", title + text, and the two actions (form + phone with the homepage phone
 * icon, white on blue). Paddings = the homepage contact form box (60 on 1420 / 1180, 40 on 960 / 660, 40×30 on phones).
 * Last block before the footer: 60 above (the block before ends with 60 → 120 between, homepage rhythm), 120 below.
 */
export default function CtaBanner({
  // client's pick (variant 2 of the proposed texts): the question the reader asks himself
  title,
  text,
  locale = "de",
}: {
  title?: string;
  text?: ReactNode;
  locale?: Locale;
}) {
  const en = locale === "en";
  title ??= en ? "Where does your business stand on tax?" : "Wo steht Ihr Unternehmen steuerlich?";
  text ??= en
    ? "Let’s look at it together — in a free initial consultation, in person or by\u00a0video."
    : "Wir sehen es uns gemeinsam an — im kostenlosen Erstgespräch, persönlich oder per\u00a0Video.";
  return (
    <section aria-labelledby="cta-title" className="pt-[calc(var(--vs)*60px)] pb-[calc(var(--vs)*120px)]">
      <div className="container-site">
        <div
          className="flex flex-col items-center gap-[30px] bg-blue px-[30px] py-10 text-center text-white md:p-10 lg:flex-row lg:text-left xl:p-[60px]"
          data-reveal
        >
          {/* 140px photo circle, face crop as in Figma "photo-circle" (imageTransform of the 1400×1045 photo), 1px white/40 ring */}
          <span className="relative size-[140px] shrink-0 overflow-hidden rounded-full">
            <span className="absolute" style={{ width: "373.051%", height: "278.513%", left: "-131.416%", top: "-30.656%" }}>
              <Image src="/images/team/karsten-ahlhoff.jpg" alt="Karsten Ahlhoff" fill sizes="530px" />
            </span>
            <span aria-hidden className="absolute inset-0 rounded-full border border-white/40" />
          </span>

          <div className="flex flex-1 flex-col gap-[10px]">
            {/* dash inline, so it stays in front of the first line when the label wraps */}
            <p className="text-label font-bold text-white/60 uppercase">
              <span aria-hidden className="mr-[10px] inline-block h-px w-5 bg-current align-middle" />
              {en ? "Your personal contact" : "Ihr persönlicher Ansprechpartner"}
            </p>
            <h2 id="cta-title" className="font-display text-h3-lg font-bold uppercase">
              {title}
            </h2>
            {/* stacked layout (below 1024): text at most 440 wide, centred */}
            <p className="text-lead font-light tracking-[-0.03em] text-white/80 max-xl:text-[16px] max-xl:leading-[24px] max-lg:mx-auto max-lg:max-w-[440px]">{text}</p>
          </div>

          <div className="flex shrink-0 flex-col gap-[10px]">
            {/* phones: like the homepage hero buttons (30 side padding, 20 below 375 where the box is only 260 wide, 16/20 text, 50 high), so the label stays on one line */}
            <Button href={routesFor(locale).kontakt} className="max-md:px-[30px] max-md:text-[16px] max-md:leading-[20px] max-[374px]:px-[20px]!">
              {en ? "Book a consultation" : "Erstgespräch vereinbaren"}
            </Button>
            {/* Figma information › hovers, phone button on blue (9446:2249): white 1 % fill + white 20 % stroke + blur 30;
                hover = client's pick (variant 5 of the former hover test page): stroke white 60 %, the icon rings */}
            <a
              href="tel:+49303069850"
              className="group/phone flex items-center justify-center gap-[10px] rounded-pill border border-white/20 bg-white/[0.01] px-[34px] py-[14px] text-lead leading-[30px] font-bold whitespace-nowrap text-white backdrop-blur-glass transition-colors hover:border-white/60 max-md:px-[29px] max-md:text-[16px] max-md:leading-[20px] max-[374px]:px-[19px]!"
            >
              <Image src="/images/social/phone.svg" alt="" width={20} height={20} className="shrink-0 group-hover/phone:animate-ring motion-reduce:group-hover/phone:animate-none" />
              {phoneLabel(locale)}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
