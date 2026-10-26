import Image from "next/image";
import ArticleCard from "@/components/ArticleCard";
import Button from "@/components/Button";
import Contact from "@/components/Contact";
import Faq from "@/components/Faq";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import Process from "@/components/Process";
import Prose from "@/components/Prose";
import SectionHeading from "@/components/SectionHeading";
import { ServiceCard } from "@/components/Services";
import ServicesCards from "@/components/ServicesCards";
import { articleBySlugFor } from "@/lib/blog-locale";
import { BLOG_SLUGS, type Locale } from "@/lib/i18n";
import { revealDelay } from "@/lib/reveal";
import { routesFor, serviceBaseFor, servicesFor } from "@/lib/routes";
import type { ServiceContent } from "@/lib/services-content";
import { serviceExtrasFor, servicePagesFor } from "@/lib/services-locale";
import { CARD, HERO_BUTTON, HERO_BUTTON_OUTLINE } from "@/lib/styles";

/** icon ring of the homepage Leistungen cards (64 → 80 from 1180) */
const RING =
  "grid size-16 shrink-0 place-items-center rounded-full border border-blue/20 bg-linear-to-b from-blue/10 to-blue/0 bg-origin-border xl:size-20";
/** card title / text sizes of the homepage scale */
const CARD_TITLE = "text-[18px] leading-[24px] font-extrabold tracking-[-0.05em] 2xl:text-[20px] 2xl:leading-[26px]";
const CARD_TEXT = "leading-[26px] tracking-[-0.03em] text-dark/60";
/** light → light sections: 60 + 60 (homepage rhythm); the first one after the hero 120 on top */
const SECTION = "py-[calc(var(--vs)*60px)]";

/** Service H1: the title with its accent (the end of the title) in blue — a one-word title is all blue. */
export function ServiceTitle({ title, accent }: { title: string; accent: string }) {
  const lead = title.endsWith(accent) ? title.slice(0, -accent.length).trimEnd() : title;
  if (lead === title) return title;
  return (
    <>
      {lead && <>{lead} </>}
      <span className="text-blue">{accent}</span>
    </>
  );
}

/**
 * Service page (/leistungen/<slug>/), structure after the competitor review: who it is for / typical occasions, concrete scope, the service's own process, a longer FAQ (incl. fees), related articles, other services, contact form.
 */
export default function ServicePage({ service, locale = "de" }: { service: ServiceContent; locale?: Locale }) {
  const en = locale === "en";
  const ROUTES = routesFor(locale);
  const SERVICES = servicesFor(locale);
  const SERVICE_BASE = serviceBaseFor(locale);
  const extras = serviceExtrasFor(locale, service.slug);
  const others = servicePagesFor(locale).filter((s) => s.slug !== service.slug);
  // `related` holds German article slugs (both languages) → the English article of the same pair
  const related = extras.related
    .map((slug) => articleBySlugFor(locale, en ? (BLOG_SLUGS.find((p) => p[0] === slug)?.[1] ?? slug) : slug))
    .filter((a) => a !== undefined);

  return (
    <PageShell locale={locale}>
      <PageHero
        crumbs={[
          { label: en ? "Home" : "Startseite", href: ROUTES.home },
          { label: en ? "Services" : "Leistungen", href: ROUTES.leistungen },
          { label: service.title, href: SERVICES.find((s) => s.label === service.title)?.href ?? ROUTES.leistungen },
        ]}
        locale={locale}
        eyebrow={en ? "Service" : "Leistung"}
        title={<ServiceTitle title={service.title} accent={service.titleAccent} />}
        intro={service.description}
        image={service.image}
        actions={
          <>
            <Button href="#kontakt" className={HERO_BUTTON}>
              {en ? "Book a consultation" : "Erstgespräch vereinbaren"}
            </Button>
            <Button href={ROUTES.leistungen} variant="outline" className={HERO_BUTTON_OUTLINE}>
              {en ? "All services" : "Alle Leistungen"}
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
              eyebrow={en ? "Who it’s for" : "Für wen"}
              align="lg-left"
              title={
                <>
                  {/* the blue part on its own line (client) */}
                  {service.overviewTitle[0]} <br />
                  <span className="text-blue">{service.overviewTitle[1]}</span>
                </>
              }
            />
            <Prose data-reveal style={revealDelay(150)}>
              {service.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Prose>
          </div>
          <div className="flex flex-col gap-5">
            <p className="text-label font-bold text-blue uppercase max-lg:text-center" data-reveal>
              {en ? "Typical occasions" : "Typische Anlässe"}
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
            eyebrow={en ? "Scope" : "Leistungsumfang"}
            title={
              <>
                {en ? "What we" : "Was wir für Sie"} <span className="text-blue">{en ? "take care of" : "übernehmen"}</span>
              </>
            }
          />
          {/* phones: the slider of the other card rows (client) */}
          <ServicesCards
            id="scope-cards"
            label={en ? "service area" : "Leistungsbereich"}
            gridClassName={extras.scope.length === 3 ? "lg:grid-cols-3" : "md:grid-cols-2"}
            tiles={extras.scope.map((block, i) => ({
              key: block.title,
              photo: false,
              delay: i * 100,
              node: (
                <div className={`${CARD} flex h-full flex-col gap-5 p-[30px]`} data-reveal style={revealDelay(i * 100)}>
                  {/* an icon that exists on the site, else the ring stays empty until the new icon is added */}
                  <span className={RING}>{block.icon && <Image src={block.icon} alt="" width={34} height={34} />}</span>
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
              ),
            }))}
          />
        </div>
      </section>

      <Process number={null} steps={extras.steps} eyebrow={en ? "Process" : "Ablauf"} title={
          <>
            {extras.stepsTitle[0]} <span className="text-blue">{extras.stepsTitle[1]}</span>
          </>
        } intro={extras.stepsIntro} locale={locale} />

      <Faq number={null} items={extras.faq} locale={locale} />

      {/* Related articles */}
      {related.length > 0 && (
        <section aria-labelledby="related-title" className={SECTION}>
          <div className="container-site flex flex-col gap-(--hg)">
            <SectionHeading
              id="related-title"
              eyebrow={en ? "Articles" : "Fachartikel"}
              title={
                <>
                  {en ? "More on this topic" : "Mehr zum Thema"} <span className="text-blue">{en ? "in our blog" : "im Blog"}</span>
                </>
              }
            />
            {/* phones: the slider of the other card rows (client) */}
            <ServicesCards
              id="related-cards"
              label={en ? "article" : "Artikel"}
              gridClassName="md:grid-cols-2 xl:grid-cols-3"
              tiles={related.map((r, i) => ({
                key: r.slug,
                photo: false,
                delay: i * 100,
                className: i === 2 ? "md:max-xl:hidden" : "",
                node: <ArticleCard article={r} headingLevel="h3" locale={locale} />,
              }))}
            />
          </div>
        </section>
      )}

      <Contact number={null} locale={locale} />

      {/* Other services */}
      {/* last block (client: after the form): the form's own 120 bottom is the gap (phones 20 + 40 = 60), 120 to the footer */}
      <section aria-labelledby="more-title" className="pb-[calc(var(--vs)*120px)] max-md:pt-10">
        <div className="container-site flex flex-col gap-(--hg)">
          <SectionHeading
            id="more-title"
            eyebrow={en ? "More services" : "Weitere Leistungen"}
            title={
              <>
                {en ? "You might" : "Das könnte Sie"} <span className="text-blue">{en ? "also be interested in" : "auch interessieren"}</span>
              </>
            }
          />
          {/* the homepage Leistungen cards (client) — same grid, phones the same slider */}
          <ServicesCards
            id="more-cards"
            tiles={others.map((s, i) => ({
              key: s.slug,
              photo: false,
              delay: (i % 3) * 100,
              node: (
                <ServiceCard
                  service={{ kind: "service", title: s.title, text: [s.claim, ""], icon: s.icon }}
                  delay={(i % 3) * 100}
                  href={`${SERVICE_BASE}${s.slug}/`}
                  locale={locale}
                />
              ),
            }))}
          />
        </div>
      </section>
    </PageShell>
  );
}
