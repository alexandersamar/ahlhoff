import Image from "next/image";
import Button, { buttonClassName } from "@/components/Button";
import { phoneLabel } from "@/lib/firm";
import type { Locale } from "@/lib/i18n";
import { routesFor } from "@/lib/routes";
import { CARD } from "@/lib/styles";

const PERSON = {
  name: "Karsten Ahlhoff",
  photo: "/images/team/karsten-ahlhoff.jpg",
};

/** "Ihr persönlicher Ansprechpartner" — avatar card with two buttons (article sidebar). */
export default function ContactPerson({ locale = "de" }: { locale?: Locale } = {}) {
  const en = locale === "en";
  return (
    <div className={`${CARD} flex flex-col gap-5 p-[30px] max-lg:items-center max-lg:text-center`}>
      <div className="flex items-center gap-4 max-lg:flex-col">
        {/* as the photo circle of the CtaBanner below (client's pick): Figma "photo-circle" face crop, 1px ring inside —
            blue-light-new on the white card, like the Kontakt quote card */}
        <span className="relative size-16 shrink-0">
          <span className="absolute inset-0 overflow-hidden rounded-full">
            <span className="absolute" style={{ width: "373.051%", height: "278.513%", left: "-131.416%", top: "-30.656%" }}>
              <Image src={PERSON.photo} alt="" fill sizes="240px" />
            </span>
            <span aria-hidden className="absolute inset-0 rounded-full border border-blue-light-new" />
          </span>
          {/* status dot outside the clipped circle, so it isn't cut */}
          <span aria-hidden className="absolute right-0 bottom-0 size-4 rounded-full border-2 border-white bg-green" />
        </span>
        {/* name / role as in the homepage quote card; no gap on the 1180 / 960 steps (client's pick) */}
        <span className="flex flex-col gap-1 lg:max-2xl:gap-0">
          <span className="text-[18px] leading-[26px] font-bold 2xl:text-[20px]">{PERSON.name}</span>
          <span className="text-[13px] leading-[18px] text-dark/60">{en ? "Managing Director & Tax Adviser" : "Geschäftsführer & Steuerberater"}</span>
        </span>
      </div>
      <p className="font-display text-h3 font-bold uppercase">{en ? "Questions on this topic?" : "Fragen zu diesem Thema?"}</p>
      {/* client's pick (K6 of the article elements test): two equal buttons — red "Erstgespräch vereinbaren", outline phone;
          full width in the sidebar, below lg as wide as the longer one (centred) */}
      <div className="flex w-full flex-col gap-[10px] max-lg:w-fit">
        {/* narrow sidebar (1180 step): the homepage hero's 960-step button size (15/20 text, 16 padding) keeps it on one line */}
        <Button href={routesFor(locale).kontakt} size="sm" className="lg:max-2xl:px-[16px] lg:max-2xl:text-[15px]">
          {en ? "Book a consultation" : "Erstgespräch vereinbaren"}
        </Button>
        {/* phone icon as on the homepage outline phone button (Process): blue → red-dark cross-fade, rings on hover */}
        <a href="tel:+49303069850" className={`group/phone ${buttonClassName("outline", "sm")}`}>
          <span className="relative size-5 shrink-0 group-hover/phone:animate-ring motion-reduce:group-hover/phone:animate-none">
            <Image src="/images/process/icon-phone-hover.svg" alt="" width={20} height={20} className="absolute inset-0" />
            <Image src="/images/process/icon-phone.svg" alt="" width={20} height={20} className="absolute inset-0 transition-opacity group-hover/phone:opacity-0" />
          </span>
          {phoneLabel(locale)}
        </a>
      </div>
    </div>
  );
}

/**
 * Kontakt page: the contact person as the homepage quote card (Kooperationsschritte figure) in its white version — card
 * surface (CARD), 30 padding, 30 between the left column and the text, quote → line → name 20 — with the round 100px
 * Figma "photo-circle" in place of the quote icon. Quote / name / role sizes = the homepage quote card; eyebrow = section eyebrow.
 */
export function ContactPersonQuote({ quote, locale = "de" }: { quote?: string; locale?: Locale } = {}) {
  const en = locale === "en";
  quote ??= en
    ? "In the initial consultation we listen, assess your situation and tell you honestly where we see potential — free of charge and without obligation."
    : "Im Erstgespräch hören wir zu, ordnen Ihre Situation ein und sagen Ihnen ehrlich, wo wir Potenzial sehen — kostenlos und unverbindlich.";
  return (
    <figure className={`${CARD} flex flex-col gap-[30px] p-[30px] max-sm:items-center max-sm:text-center sm:flex-row`}>
      {/* Figma "photo-circle" (9444:2243), 100×100 on every step (client's pick; Figma 140), 1px blue-light-new stroke INSIDE (drawn over the photo), photo cropped
          to the face — Figma imageTransform scale 0.2681/0.3590, offset 0.3523/0.1101 of the 1400×1045 image */}
      <span className="relative size-[100px] shrink-0 self-start overflow-hidden rounded-full max-sm:self-center">
        <span className="absolute" style={{ width: "373.051%", height: "278.513%", left: "-131.416%", top: "-30.656%" }}>
          <Image src={PERSON.photo} alt={PERSON.name} fill sizes="380px" />
        </span>
        <span aria-hidden className="absolute inset-0 rounded-full border border-blue-light-new" />
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-5">
        {/* label → quote 10 (the rest of the card keeps 20); dash inline with the text, so it stays in front of the first line
            when the label wraps (phones) */}
        <div className="flex flex-col gap-[10px]">
          <p className="text-label font-bold text-blue uppercase">
            <span aria-hidden className="mr-[10px] inline-block h-px w-5 bg-current align-middle" />
            {en ? "Your personal contact" : "Ihr persönlicher Ansprechpartner"}
          </p>
          <blockquote className="text-[18px] leading-[28px] font-light text-dark italic xl:text-[20px] 2xl:text-[22px] 2xl:leading-[32px]">
            <p>{en ? `“${quote}”` : `„${quote}“`}</p>
          </blockquote>
        </div>
        <div aria-hidden className="h-px w-full bg-dark/10" />
        <figcaption className="flex flex-col gap-1">
          <span className="text-[18px] leading-[26px] font-bold 2xl:text-[20px]">{PERSON.name}</span>
          <span className="text-[13px] leading-[18px] text-dark/60">{en ? "Managing Director & Tax Adviser" : "Geschäftsführer & Steuerberater"}</span>
        </figcaption>
      </div>
    </figure>
  );
}
