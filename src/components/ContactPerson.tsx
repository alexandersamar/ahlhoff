import Image from "next/image";
import Button from "@/components/Button";
import CornerFrame from "@/components/CornerFrame";
import { ROUTES } from "@/lib/routes";
import { CARD } from "@/lib/styles";

const PERSON = {
  name: "Karsten Ahlhoff",
  role: "Geschäftsführer & Steuerberater",
  photo: "/images/team/karsten-ahlhoff.jpg",
};

/**
 * "Ihr persönlicher Ansprechpartner" — a named person next to forms and in sidebars.
 * `variant="large"`: framed portrait + quote (Kontakt page); `"compact"`: avatar card with a CTA (article sidebar).
 */
export default function ContactPerson({ variant = "large" }: { variant?: "large" | "compact" }) {
  if (variant === "compact") {
    return (
      <div className={`${CARD} flex flex-col gap-5 p-[30px] max-lg:items-center max-lg:text-center`}>
        <div className="flex items-center gap-4 max-lg:flex-col">
          <span className="relative size-16 shrink-0 overflow-hidden rounded-full">
            <Image src={PERSON.photo} alt="" fill sizes="64px" className="object-cover object-top" />
            <span aria-hidden className="absolute right-1 bottom-1 size-3 rounded-full border-2 border-white bg-blue" />
          </span>
          <span className="flex flex-col">
            <span className="text-[18px] leading-[26px] font-bold 2xl:text-[20px]">{PERSON.name}</span>
            <span className="text-[13px] leading-[18px] text-dark/60">Ihr persönlicher Ansprechpartner</span>
          </span>
        </div>
        <p className="font-display text-h3 font-bold uppercase">Fragen zu diesem Thema?</p>
        <p className="leading-[26px] tracking-[-0.03em] text-dark/60">
          Wir prüfen, was das für Sie bedeutet — persönlich, verständlich und mit konkreten Empfehlungen.
        </p>
        <div className="flex flex-col gap-[10px] max-lg:items-center">
          <Button href={ROUTES.kontakt} size="sm">
            Erstgespräch vereinbaren
          </Button>
          <a href="tel:+49303069850" className="self-center font-bold text-blue transition-colors hover:text-red-dark lg:self-start">
            (030) 306985-0
          </a>
        </div>
      </div>
    );
  }

  return (
    // gaps = homepage Kontakt text column (20 / 30 from md / 40 from xl); photo = hero corner frame (720×524, photo 20
    // inside, scaled); label = section eyebrow; name / role = Team card (20/22 → 24/26, 4 apart); quote = Kooperationsschritte
    // quote; text block gaps = Team card (20, scaled)
    <div className="flex h-full flex-col gap-5 max-lg:items-center max-lg:text-center md:gap-[30px] xl:gap-10">
      <div className="relative aspect-[720/524] w-full max-w-[640px] lg:aspect-auto lg:max-w-none lg:flex-1" data-reveal="fade">
        <CornerFrame className="absolute inset-0" />
        <div className="absolute inset-5 overflow-hidden lg:inset-[calc(var(--s)*20px)]" data-reveal="curtain">
          <Image src={PERSON.photo} alt={PERSON.name} fill sizes="(min-width: 1024px) 640px, 100vw" className="object-cover object-[50%_20%]" />
        </div>
      </div>
      <div className="flex flex-col gap-5 lg:gap-[calc(var(--s)*20px)]" data-reveal>
        <p className="flex items-center gap-[10px] text-label font-bold text-blue uppercase max-lg:justify-center">
          <span aria-hidden className="h-px w-5 bg-current" />
          Ihr persönlicher Ansprechpartner
        </p>
        <div className="flex flex-col gap-1">
          <p className="text-[20px] leading-[22px] font-extrabold tracking-[-0.05em] 2xl:text-[24px] 2xl:leading-[26px]">{PERSON.name}</p>
          <p className="text-label leading-[22px] tracking-[-0.03em] text-dark/60">{PERSON.role}</p>
        </div>
        <blockquote className="max-w-[560px] text-[18px] leading-[28px] font-light text-dark/80 italic xl:text-[20px] 2xl:text-[22px] 2xl:leading-[32px]">
          „Im Erstgespräch hören wir zu, ordnen Ihre Situation ein und sagen Ihnen ehrlich, wo wir Potenzial sehen — kostenlos
          und unverbindlich.“
        </blockquote>
      </div>
    </div>
  );
}
