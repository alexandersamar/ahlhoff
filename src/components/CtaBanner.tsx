import Image from "next/image";
import Button from "@/components/Button";
import { ROUTES } from "@/lib/routes";

/**
 * Closing call to action for pages without the full contact section (blog, legal pages):
 * a blue box like the contact form card, headline + two actions. Last block before the footer: 60 above (the block
 * before ends with 60 → 120 between, homepage rhythm), 120 below like the homepage's last section.
 */
export default function CtaBanner({
  title = "Lassen Sie uns über Ihre Situation sprechen",
  text = "Ein kostenloses Erstgespräch zeigt, wo Ihr Unternehmen steuerlich steht und welche Gestaltungen sich lohnen.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section aria-labelledby="cta-title" className="pt-[calc(var(--vs)*60px)] pb-[calc(var(--vs)*120px)]">
      <div className="container-site">
        <div
          className="relative flex flex-col items-center gap-5 overflow-hidden bg-blue px-[30px] py-10 text-center text-white md:p-[60px] lg:flex-row lg:justify-between lg:text-left"
          data-reveal
        >
          <Image
            src="/images/services/logo-icon-full.svg"
            alt=""
            width={1351}
            height={1556}
            aria-hidden
            className="pointer-events-none absolute -top-1/4 right-[-10%] h-[160%] w-auto max-w-none opacity-[0.06] invert"
          />
          <div className="relative flex max-w-[640px] flex-col gap-[10px]">
            <h2 id="cta-title" className="font-display text-h3-lg font-bold uppercase">
              {title}
            </h2>
            <p className="text-lead font-light tracking-[-0.03em] text-white/80 max-xl:text-[16px] max-xl:leading-[24px]">{text}</p>
          </div>
          <div className="relative flex shrink-0 flex-wrap justify-center gap-[10px]">
            <Button href={`${ROUTES.kontakt}`}>Erstgespräch vereinbaren</Button>
            <a
              href="tel:+49303069850"
              className="flex items-center justify-center gap-[10px] rounded-pill border border-white/40 px-[34px] py-[14px] text-lead leading-[30px] font-bold whitespace-nowrap text-white transition-colors hover:border-white hover:bg-white/10"
            >
              (030) 306985-0
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
