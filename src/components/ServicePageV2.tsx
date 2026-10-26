import Image from "next/image";
import Link from "next/link";
import ArticleCard from "@/components/ArticleCard";
import Button from "@/components/Button";
import Contact from "@/components/Contact";
import { ContactPersonQuote } from "@/components/ContactPerson";
import Faq from "@/components/Faq";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import Process from "@/components/Process";
import Prose from "@/components/Prose";
import SectionHeading from "@/components/SectionHeading";
import { articleBySlug } from "@/lib/blog";
import { revealDelay } from "@/lib/reveal";
import { ROUTES, SERVICES, SERVICE_BASE } from "@/lib/routes";
import { SERVICE_PAGES, type ServiceContent, type ServiceExtras } from "@/lib/services-content";
import { CARD, HERO_BUTTON, HERO_BUTTON_OUTLINE } from "@/lib/styles";

/** icon ring of the homepage Leistungen cards (64 → 80 from 1180) */
const RING =
  "grid size-16 shrink-0 place-items-center rounded-full border border-blue/20 bg-linear-to-b from-blue/10 to-blue/0 bg-origin-border xl:size-20";
/** card title / text sizes of the homepage scale */
const CARD_TITLE = "text-[18px] leading-[24px] font-extrabold tracking-[-0.05em] 2xl:text-[20px] 2xl:leading-[26px]";
const CARD_TEXT = "leading-[26px] tracking-[-0.03em] text-dark/60";
/** light → light sections: 60 + 60 (homepage rhythm); the first one after the hero 120 on top */
const SECTION = "py-[calc(var(--vs)*60px)]";

/**
 * Service page, version 2 (competitor review): who it is for / typical occasions, concrete scope, deadlines + contact person,
 * the service's own process, a longer FAQ (incl. fees), related articles, other services, contact form.
 * Test copy for the first service; rolled out to all services once approved.
 */
export default function ServicePageV2({ service, extras }: { service: ServiceContent; extras: ServiceExtras }) {
  const others = SERVICE_PAGES.filter((s) => s.slug !== service.slug);
  const related = extras.related.map(articleBySlug).filter((a) => a !== undefined);

  return (
    <PageShell>
      <PageHero
        crumbs={[
          { label: "Startseite", href: ROUTES.home },
          { label: "Leistungen", href: ROUTES.leistungen },
          { label: service.title, href: SERVICES.find((s) => s.label === service.title)?.href ?? ROUTES.leistungen },
        ]}
        eyebrow="Leistung"
        title={service.title}
        intro={service.description}
        image={service.image}
        actions={
          <>
            <Button href="#kontakt" className={HERO_BUTTON}>
              Erstgespräch vereinbaren
            </Button>
            <Button href={ROUTES.leistungen} variant="outline" className={HERO_BUTTON_OUTLINE}>
              Alle Leistungen
            </Button>
          </>
        }
      />

      {/* Who it is for: intro text + typical occasions (numbered, like the benefit cards of v1) */}
      <section aria-labelledby="overview-title" className="pt-[calc(var(--vs)*120px)] pb-[calc(var(--vs)*60px)]">
        <div className="container-site grid gap-(--hg) lg:grid-cols-2 lg:gap-x-10 xl:gap-x-[60px] 2xl:gap-x-[100px]">
          <div className="flex flex-col gap-[30px]">
            <SectionHeading
              id="overview-title"
              eyebrow="Für wen"
              align="lg-left"
              title={
                <>
                  {service.overviewTitle[0]} <span className="text-blue">{service.overviewTitle[1]}</span>
                </>
              }
            />
            <Prose className="max-lg:text-center" data-reveal style={revealDelay(150)}>
              {service.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Prose>
          </div>
          <div className="flex flex-col gap-5">
            <p className="text-label font-bold text-blue uppercase max-lg:text-center" data-reveal>
              Typische Anlässe
            </p>
            <ul className="flex flex-col gap-[10px]">
              {extras.occasions.map((o, i) => (
                <li key={o.title} className={`${CARD} flex gap-5 p-[30px]`} data-reveal style={revealDelay(i * 100)}>
                  <span className="text-step-number font-bold text-blue max-md:text-[28px] max-md:leading-8 lg:max-xl:text-[28px] lg:max-xl:leading-8">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="flex flex-col gap-[10px]">
                    <h3 className={CARD_TITLE}>{o.title}</h3>
                    <p className={CARD_TEXT}>{o.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Scope */}
      <section aria-labelledby="scope-title" className={SECTION}>
        <div className="container-site flex flex-col gap-(--hg)">
          <SectionHeading
            id="scope-title"
            eyebrow="Leistungsumfang"
            title={
              <>
                Was wir für Sie <span className="text-blue">übernehmen</span>
              </>
            }
          />
          <div className={`grid gap-[10px] ${extras.scope.length === 3 ? "lg:grid-cols-3" : "md:grid-cols-2"}`}>
            {extras.scope.map((block, i) => (
              <div key={block.title} className={`${CARD} flex flex-col gap-5 p-[30px]`} data-reveal style={revealDelay(i * 100)}>
                <span className={RING}>
                  <Image src={service.icon} alt="" width={34} height={34} />
                </span>
                <h3 className={CARD_TITLE}>{block.title}</h3>
                <ul className="flex flex-col gap-2">
                  {block.items.map((item) => (
                    <li key={item} className="flex gap-[10px] leading-[26px] tracking-[-0.03em] text-dark/80">
                      <span aria-hidden className="flex h-[26px] shrink-0 items-center">
                        <span className="h-[1.5px] w-3 bg-red" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deadlines (facts table) + the contact person */}
      <section aria-labelledby="facts-title" className={SECTION}>
        <div className="container-site flex flex-col gap-(--hg)">
          <SectionHeading
            id="facts-title"
            eyebrow={extras.facts.eyebrow}
            title={
              <>
                {extras.facts.title[0]} <span className="text-blue">{extras.facts.title[1]}</span>
              </>
            }
            intro={extras.facts.intro}
          />
          <div className="grid gap-[10px] lg:grid-cols-2">
            <dl className={`${CARD} flex flex-col gap-5 p-[30px]`} data-reveal>
              {extras.facts.rows.map(([label, value], i) => (
                <div key={label} className="flex flex-col gap-5">
                  {i > 0 && <span aria-hidden className="h-px w-full bg-dark/10" />}
                  <div className="flex flex-col gap-[10px]">
                    <dt className={CARD_TITLE}>{label}</dt>
                    <dd className={CARD_TEXT}>{value}</dd>
                  </div>
                </div>
              ))}
            </dl>
            <div className="flex flex-col [&>figure]:flex-1" data-reveal style={revealDelay(100)}>
              <ContactPersonQuote quote={extras.contactQuote} />
            </div>
          </div>
        </div>
      </section>

      <Process number={null} steps={extras.steps} eyebrow="Ablauf" title={extras.stepsTitle} intro={extras.stepsIntro} />

      <Faq number={null} items={extras.faq} />

      {/* Related articles */}
      {related.length > 0 && (
        <section aria-labelledby="related-title" className={SECTION}>
          <div className="container-site flex flex-col gap-(--hg)">
            <SectionHeading
              id="related-title"
              eyebrow="Fachartikel"
              title={
                <>
                  Mehr zum Thema <span className="text-blue">im Blog</span>
                </>
              }
            />
            <ul className="grid gap-[10px] md:grid-cols-2 xl:grid-cols-3">
              {related.map((r, i) => (
                <li key={r.slug} className={i === 2 ? "md:max-xl:hidden" : ""} data-reveal style={revealDelay(i * 100)}>
                  <ArticleCard article={r} headingLevel="h3" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Other services */}
      <section aria-labelledby="more-title" className={SECTION}>
        <div className="container-site flex flex-col gap-(--hg)">
          <SectionHeading
            id="more-title"
            eyebrow="Weitere Leistungen"
            title={
              <>
                Das könnte Sie <span className="text-blue">auch interessieren</span>
              </>
            }
          />
          <ul className="grid gap-[10px] sm:grid-cols-2 lg:grid-cols-3">
            {others.map((s, i) => (
              <li key={s.slug} data-reveal style={revealDelay(i * 80)}>
                <Link
                  href={`${SERVICE_BASE}${s.slug}/`}
                  className={`${CARD} group flex h-full flex-col justify-between gap-5 p-[30px] transition-transform hover:-translate-y-1`}
                >
                  <span className="flex flex-col gap-5">
                    <span className={RING}>
                      <Image src={s.icon} alt="" width={34} height={34} />
                    </span>
                    <span className="text-[max(18px,round(calc(var(--ts)*24px),1px))] leading-[max(24px,round(calc(var(--ts)*30px),2px))] font-extrabold tracking-[-0.05em] transition-colors group-hover:text-blue">
                      {s.title}
                    </span>
                  </span>
                  <span className={CARD_TEXT}>{s.claim}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Contact number={null} />
    </PageShell>
  );
}
