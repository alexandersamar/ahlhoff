import Image from "next/image";
import type { ReactNode } from "react";
import Prose from "@/components/Prose";
import { revealDelay } from "@/lib/reveal";
import { CARD } from "@/lib/styles";

/*
 * English courtesy translation of the Impressum body (src/app/impressum/page.tsx) — same layout, only the text changes.
 * German statute names / abbreviations are kept; outdated references are translated as they stand in the German text.
 */

const CONTACTS = [
  { label: "Phone", value: "(030) 306985 – 0", href: "tel:+49303069850", icon: "/images/social/phone.svg" },
  { label: "E-mail", value: "email@ahlhoff.de", href: "mailto:email@ahlhoff.de", icon: "/images/social/mail.svg" },
];

/** One legal section as a card: heading + text in the prose style. */
function LegalCard({ title, children, delay, wide }: { title: ReactNode; children: ReactNode; delay: number; wide?: boolean }) {
  return (
    <section className={`${CARD} p-[30px] md:p-10 ${wide ? "lg:col-span-2" : ""}`} data-reveal style={revealDelay(delay)}>
      <Prose>
        <h2>{title}</h2>
        {children}
      </Prose>
    </section>
  );
}

export default function LegalNoticeContent() {
  return (
    <div className="container-site grid gap-[10px] pb-[calc(var(--vs)*60px)] lg:grid-cols-2">
      {/* "Information pursuant to § 5 TMG" + "Contact": the highlighted card */}
      {/* two groups (address, contact) 30 apart, 20 inside */}
      <section className="flex flex-col gap-[30px] bg-blue p-[30px] text-white md:p-10" data-reveal>
        <div className="flex flex-col gap-5">
          <p className="leading-[26px] tracking-[-0.03em] text-white/80 xl:text-[18px]">
            This is a courtesy translation. Only the German version is legally binding.
          </p>
          <h2 className="font-display text-h3 font-bold uppercase">Information pursuant to § 5 TMG</h2>
          <p className="leading-[26px] tracking-[-0.03em] text-white/80 xl:text-[18px]">
            <strong className="text-white">Dr. Ahlhoff GmbH, Steuerberatungsgesellschaft Treuhandgesellschaft</strong>
            <br />
            Kaiserdamm 31
            <br />
            14057 Berlin
          </p>
          <p className="leading-[26px] tracking-[-0.03em] text-white/80 xl:text-[18px]">
            Commercial register: HRB10855
            <br />
            Register court: Amtsgericht Charlottenburg (Charlottenburg Local Court)
          </p>
          <p className="leading-[26px] tracking-[-0.03em] text-white/80 xl:text-[18px]">
            <strong className="text-white">Represented by:</strong>
            <br />
            Dr. Jürgen Ahlhoff
          </p>
        </div>
        <div className="flex flex-col gap-5">
          <h2 className="font-display text-h3 font-bold uppercase">Contact</h2>
          <ul className="flex flex-col gap-4">
            {CONTACTS.map((c) => (
              <li key={c.label}>
                <a href={c.href} className="group flex items-center gap-4">
                  {/* 52 like the Kontakt cards / Team LinkedIn button; background = the form's active step number (blue + inner shadow) */}
                  <span className="grid size-[52px] shrink-0 place-items-center rounded-full bg-blue shadow-button-inset transition-[background-color,box-shadow] group-hover:bg-red-dark group-hover:shadow-button-inset-hover">
                    <Image src={c.icon} alt="" width={20} height={20} />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-[14px] leading-5 text-white/60">{c.label}:</span>
                    <span className="font-bold transition-colors group-hover:text-white/80">{c.value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <LegalCard title="Professional title and professional regulations" delay={100}>
        <p>
          Professional title: Steuerberater (tax adviser)
          <br />
          Competent chamber: Steuerberater Kammer Berlin (Berlin Chamber of Tax Advisers)
          <br />
          Conferred by: Germany
        </p>
        <p>The following professional regulations apply:</p>
        <ol className="list-none">
          <li>Tax Advisers Act (Steuerberatungsgesetz, StBerG)</li>
          <li>Implementing Regulations to the Tax Advisers Act (DVStB)</li>
          <li>Professional Code of Conduct (Berufsordnung, BOStB)</li>
          <li>Tax Advisers’ Fee Ordinance (Steuerberatergebührenverordnung, StBGebV)</li>
        </ol>
        <p>
          The regulations can be viewed at:
          <br />
          <a href="https://www.bstbk.de/de/" target="_blank" rel="noopener noreferrer">
            https://www.bstbk.de/de/
          </a>
        </p>
      </LegalCard>

      <LegalCard title="EU dispute resolution" delay={0}>
        <p>
          The European Commission provides a platform for online dispute resolution (ODR):{" "}
          <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noopener noreferrer">
            https://ec.europa.eu/consumers/odr
          </a>
          .
        </p>
        <p>Our e-mail address can be found above in this legal notice.</p>
      </LegalCard>

      <LegalCard title="Consumer dispute resolution / universal arbitration board" delay={100}>
        <p>We are neither willing nor obliged to participate in dispute resolution proceedings before a consumer arbitration board.</p>
      </LegalCard>

      <LegalCard title="Liability for content" delay={0}>
        <p>
          As a service provider, we are responsible for our own content on these pages in accordance with general legislation pursuant to
          § 7 (1) TMG. However, pursuant to §§ 8 to 10 TMG, we as a service provider are not obliged to monitor transmitted or stored
          third-party information or to investigate circumstances that indicate unlawful activity.
        </p>
        <p>
          Obligations to remove or block the use of information under general legislation remain unaffected. However, liability in this
          respect is only possible from the point in time at which we become aware of a specific infringement. As soon as we become aware of
          such infringements, we will remove the content in question immediately.
        </p>
      </LegalCard>

      <LegalCard title="Liability for links" delay={100}>
        <p>
          Our website contains links to external third-party websites over whose content we have no influence. We therefore cannot accept
          any liability for this third-party content. The respective provider or operator of the linked pages is always responsible for
          their content. The linked pages were checked for possible legal infringements at the time the link was created. No unlawful
          content was discernible at the time the link was created.
        </p>
        <p>
          However, permanent monitoring of the content of the linked pages is not reasonable without concrete evidence of an infringement.
          As soon as we become aware of infringements, we will remove such links immediately.
        </p>
      </LegalCard>

      <LegalCard title="Copyright" delay={0} wide>
        <p>
          The content and works created by the site operators on these pages are subject to German copyright law. Reproduction, editing,
          distribution and any kind of exploitation outside the limits of copyright law require the written consent of the respective
          author or creator. Downloads and copies of this site are permitted for private, non-commercial use only.
        </p>
        <p>
          Insofar as the content on this site was not created by the operator, the copyrights of third parties are respected. In
          particular, third-party content is identified as such. Should you nevertheless become aware of a copyright infringement, please
          notify us accordingly. As soon as we become aware of infringements, we will remove such content immediately.
        </p>
      </LegalCard>
    </div>
  );
}
