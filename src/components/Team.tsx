import type { ReactNode } from "react";
import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";
import TeamCards from "@/components/TeamCards";
import { RiseBelowLg } from "@/components/SlideMotion";
import type { Locale } from "@/lib/i18n";

type Member = {
  name: string;
  role: string;
  text: ReactNode;
  photo: string;
  /** TODO: replace with the members' real LinkedIn profile URLs (not in Figma) */
  linkedin: string;
};

const MEMBERS: Member[] = [
  {
    name: "Karsten Ahlhoff",
    role: "Geschäftsführer",
    text: "Verantwortet die strategische Ausrichtung im Rahmen der Digitalisierung und der Implementierung der KI. Ferner die eigenverantwortliche und umfassende steuerliche Betreuung von Unternehmen, insbesondere Kapitalgesellschaften.",
    photo: "/images/team/karsten-ahlhoff.jpg",
    linkedin: "https://www.linkedin.com/",
  },
  {
    name: "Dr. Lars Hemling",
    role: "Geschäftsführer",
    text: "Der Schwerpunkt seiner Tätigkeit beinhaltet die zukunftsorientierte steuerliche Gestaltungsberatung in allen Bereichen. Hervorzuheben ist die Beratung im Zusammenhang mit Holdingstrukturen und den damit einhergehenden komplexen steuerlichen Fragestellungen.",
    photo: "/images/team/lars-hemling.jpg",
    linkedin: "https://www.linkedin.com/",
  },
  {
    name: "Dr. Hans-Jürgen Ahlhoff",
    role: "Gründer",
    text: (
      <>
        {/* Figma has a hard line break here */}
        Begleitet die Kanzlei weiterhin beratend und <br className="hidden 2xl:inline" />
        sichert die Kontinuität von über vier Jahrzehnten Kanzleierfahrung.
      </>
    ),
    photo: "/images/team/hans-juergen-ahlhoff.jpg",
    linkedin: "https://www.linkedin.com/",
  },
];

const MEMBERS_EN: Member[] = [
  {
    name: "Karsten Ahlhoff",
    role: "Managing Director",
    text: "Responsible for the firm’s strategic direction in digitalisation and the introduction of AI, as well as the independent and comprehensive tax support of businesses, in particular corporations.",
    photo: "/images/team/karsten-ahlhoff.jpg",
    linkedin: "https://www.linkedin.com/",
  },
  {
    name: "Dr. Lars Hemling",
    role: "Managing Director",
    text: "His work focuses on forward-looking tax structuring advice in all areas — in particular advice on holding structures and the complex tax questions they raise.",
    photo: "/images/team/lars-hemling.jpg",
    linkedin: "https://www.linkedin.com/",
  },
  {
    name: "Dr. Hans-Jürgen Ahlhoff",
    role: "Founder",
    text: "Continues to support the firm in an advisory role, ensuring the continuity of more than four decades of experience.",
    photo: "/images/team/hans-juergen-ahlhoff.jpg",
    linkedin: "https://www.linkedin.com/",
  },
];

/**
 * LinkedIn button (Figma 52px circle, glyph 20px at 16/16). Standard `9403:7751`: fill blue + inner shadow 0/4;
 * hover `9403:7784`: fill red-dark + inner shadow flipped to 0/−4 (Figma › information › hovers).
 */
function LinkedInButton({ member, locale }: { member: Member; locale: Locale }) {
  return (
    <a
      href={member.linkedin}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${member.name} ${locale === "en" ? "on" : "auf"} LinkedIn`}
      className="grid size-[52px] shrink-0 place-items-center rounded-full bg-blue shadow-button-inset transition-[background-color,box-shadow] hover:bg-red-dark hover:shadow-button-inset-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue"
    >
      <Image src="/images/team/icon-linkedin-glyph.svg" alt="" width={20} height={20} />
    </a>
  );
}

function MemberCard({ member, locale }: { member: Member; locale: Locale }) {
  return (
    <article className="flex h-full flex-col shadow-3 backdrop-blur-glass">
      {/* Photo with the cut top-right corner revealing a blue accent plate (Figma 466.667×360) */}
      <RiseBelowLg i={0}>
      <div className="relative aspect-[466.667/360] w-full">
        <div className="absolute top-[5.556%] left-[4.29%] h-[88.889%] w-[91.5%] bg-blue" />
        <div className="absolute inset-0 [clip-path:polygon(0_0,74.357%_0,100%_33.241%,100%_100%,0_100%)]" data-reveal="curtain">
          <Image
            src={member.photo}
            alt={locale === "en" ? `Portrait of ${member.name}` : `Porträt von ${member.name}`}
            fill
            sizes="(min-width: 1024px) 467px, (min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
          {/* vignette (Figma "shadow"): radial, centre → edges, dark-blue 0% → 10% */}
          <div className="absolute inset-0 bg-[radial-gradient(50%_50%_at_50%_50%,transparent,color-mix(in_srgb,var(--color-dark-blue)_10%,transparent))]" />
        </div>
      </div>
      </RiseBelowLg>

      {/* Figma text block: INSIDE stroke top 0 / right, bottom, left 1px, blue 60% → 20% over the text block height,
          fill white → white 60% (spans the stroke area → bg-origin-border); both to bottom */}
      <div className="flex flex-1 flex-col gap-5 border-x border-b [border-image:linear-gradient(to_bottom,color-mix(in_srgb,var(--color-blue)_60%,transparent),color-mix(in_srgb,var(--color-blue)_20%,transparent))_1] bg-linear-to-b from-white to-white/60 bg-origin-border px-[19px] pt-6 pb-[23px] sm:px-[29px] sm:pt-[30px] sm:pb-[29px] lg:gap-[calc(var(--s)*20px)] lg:px-[calc(var(--s)*30px-1px)] lg:pt-[calc(var(--s)*30px)] lg:pb-[calc(var(--s)*30px-1px)]">
        <RiseBelowLg i={1} className="flex items-start gap-5 lg:gap-[calc(var(--s)*20px)]">
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <h3 className="text-[20px] leading-[22px] font-extrabold tracking-[-0.05em] 2xl:text-[24px] 2xl:leading-[26px]">{member.name}</h3>
            <p className="text-label leading-[22px] tracking-[-0.03em] text-dark/60">{member.role}</p>
          </div>
          <LinkedInButton member={member} locale={locale} />
        </RiseBelowLg>
        <RiseBelowLg i={2} className="flex flex-col gap-5 lg:gap-[calc(var(--s)*20px)]">
          <div aria-hidden className="h-px w-full bg-dark/10" />
          <p className="text-[14px] leading-[22px] tracking-[-0.03em] xl:text-[16px] xl:leading-[26px]">{member.text}</p>
        </RiseBelowLg>
      </div>
    </article>
  );
}

/** `number`: eyebrow number ("03" on the homepage); `null` hides it (sub-pages). */
export default function Team({ number = "03", locale = "de" }: { number?: string | null; locale?: Locale } = {}) {
  const en = locale === "en";
  return (
    <section id="team" aria-labelledby="team-title" className="scroll-mt-header pt-[calc(var(--vs)*120px)] pb-[calc(var(--vs)*60px)]">
      <div className="container-site flex flex-col gap-(--hg)">
        <SectionHeading
          id="team-title"
          number={number ?? undefined}
          eyebrow="Team"
          title={
            en ? (
              <>
                <span className="text-blue">Your</span> contacts at management level
              </>
            ) : (
              <>
                <span className="text-blue">Ihre</span> Ansprechpartner auf der Führungsebene
              </>
            )
          }
        />

        {/* 1420 / 1180: a row of 3; below xl a slider (2 cards per view on 960, 1 on 660 and phones) */}
        <TeamCards cards={(en ? MEMBERS_EN : MEMBERS).map((member) => ({ key: member.name, node: <MemberCard member={member} locale={locale} /> }))} />
      </div>
    </section>
  );
}
