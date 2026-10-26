import Image from "next/image";
import Link from "next/link";
import Button from "@/components/Button";
import Contact from "@/components/Contact";
import Faq from "@/components/Faq";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import Prose from "@/components/Prose";
import Process from "@/components/Process";
import SectionHeading from "@/components/SectionHeading";
import { revealDelay } from "@/lib/reveal";
import { ROUTES, SERVICES, SERVICE_BASE } from "@/lib/routes";
import { SERVICE_FAQ, SERVICE_PAGES, type ServiceContent } from "@/lib/services-content";
import { CARD, HERO_BUTTON, HERO_BUTTON_OUTLINE } from "@/lib/styles";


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

/** Single service page (/leistungen/<slug>/): hero + info bar, overview + benefits, scope, other services, process, FAQ, contact. */
export default function ServicePage({ service }: { service: ServiceContent }) {
  const others = SERVICE_PAGES.filter((s) => s.slug !== service.slug);

  return (
    <PageShell>
      <PageHero
        crumbs={[
          { label: "Startseite", href: ROUTES.home },
          { label: "Leistungen", href: ROUTES.leistungen },
          { label: service.title, href: SERVICES.find((s) => s.label === service.title)?.href ?? ROUTES.leistungen },
        ]}
        eyebrow="Leistung"
        title={<ServiceTitle title={service.title} accent={service.titleAccent} />}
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

      {/* Overview: intro text + benefit cards */}
      <section aria-labelledby="overview-title" className="py-[calc(var(--vs)*120px)]">
        <div className="container-site grid gap-(--hg) lg:grid-cols-2 lg:gap-x-10 xl:gap-x-[60px] 2xl:gap-x-[100px]">
          <div className="flex flex-col gap-[30px]">
            <SectionHeading
              id="overview-title"
              eyebrow="Überblick"
              align="lg-left"
              title={
                <>
                  {service.overviewTitle[0]} <span className="text-blue">{service.overviewTitle[1]}</span>
                </>
              }
            />
            <Prose data-reveal style={revealDelay(150)}>
              {service.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Prose>
          </div>
          <ul className="flex flex-col gap-[10px]">
            {service.benefits.map((b, i) => (
              <li key={b.title} className={`${CARD} flex gap-5 p-[30px]`} data-reveal style={revealDelay(i * 100)}>
                <span className="text-step-number font-bold text-blue max-md:text-[28px] max-md:leading-8 lg:max-xl:text-[28px] lg:max-xl:leading-8">{String(i + 1).padStart(2, "0")}</span>
                <div className="flex flex-col gap-[10px]">
                  <h3 className="text-[18px] leading-[24px] font-extrabold tracking-[-0.05em] 2xl:text-[20px] 2xl:leading-[26px]">{b.title}</h3>
                  <p className="leading-[26px] tracking-[-0.03em] text-dark/60">{b.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Scope */}
      <section aria-labelledby="scope-title" className="pb-[calc(var(--vs)*120px)]">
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
          <div className={`grid gap-[10px] ${service.scope.length === 3 ? "lg:grid-cols-3" : "md:grid-cols-2"}`}>
            {service.scope.map((block, i) => (
              <div key={block.title} className={`${CARD} flex flex-col gap-5 p-[30px]`} data-reveal style={revealDelay(i * 100)}>
                <span className="grid size-16 shrink-0 place-items-center rounded-full border border-blue/20 bg-linear-to-b from-blue/10 to-blue/0 bg-origin-border xl:size-20">
                  <Image src={service.icon} alt="" width={34} height={34} />
                </span>
                <h3 className="text-[18px] leading-[24px] font-extrabold tracking-[-0.05em] 2xl:text-[20px] 2xl:leading-[26px]">{block.title}</h3>
                <ul className="flex flex-col gap-2">
                  {block.items.map((item) => (
                    <li key={item} className="flex gap-[10px] leading-[26px] tracking-[-0.03em] text-dark/80">
                      {/* dash centred on the first 26px line */}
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

      {/* Other services */}
      <section aria-labelledby="more-title" className="pb-[calc(var(--vs)*60px)]">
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
          {/* 6 other services: 3 × 2 from lg, 2 × 3 from sm */}
          <ul className="grid gap-[10px] sm:grid-cols-2 lg:grid-cols-3">
            {others.map((s, i) => (
              <li key={s.slug} data-reveal style={revealDelay(i * 80)}>
                <Link
                  href={`${SERVICE_BASE}${s.slug}/`}
                  className={`${CARD} group flex h-full flex-col justify-between gap-5 p-[30px] transition-transform hover:-translate-y-1`}
                >
                  {/* icon + title on top, the claim at the bottom of the card; icon ring 64 → 80 from 1180 like the homepage cards */}
                  <span className="flex flex-col gap-5">
                    <span className="grid size-16 shrink-0 place-items-center rounded-full border border-blue/20 bg-linear-to-b from-blue/10 to-blue/0 bg-origin-border xl:size-20">
                      <Image src={s.icon} alt="" width={34} height={34} />
                    </span>
                    {/* title / text as the homepage Leistungen cards (24/30 → 20/24 → 18/24, 16/26) */}
                    <span className="text-[max(18px,round(calc(var(--ts)*24px),1px))] leading-[max(24px,round(calc(var(--ts)*30px),2px))] font-extrabold tracking-[-0.05em] transition-colors group-hover:text-blue">
                      {s.title}
                    </span>
                  </span>
                  <span className="leading-[26px] tracking-[-0.03em] text-dark/60">{s.claim}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Process number={null} />
      {SERVICE_FAQ[service.slug] && <Faq number={null} items={SERVICE_FAQ[service.slug]} />}
      <Contact number={null} />
    </PageShell>
  );
}
