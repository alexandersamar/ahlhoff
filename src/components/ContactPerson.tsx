import Image from "next/image";
import Button from "@/components/Button";
import { ROUTES } from "@/lib/routes";
import { CARD } from "@/lib/styles";

const PERSON = {
  name: "Karsten Ahlhoff",
  photo: "/images/team/karsten-ahlhoff.jpg",
};

/** "Ihr persönlicher Ansprechpartner" — avatar card with a CTA (article sidebar). */
export default function ContactPerson() {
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
