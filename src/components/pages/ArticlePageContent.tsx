import Image from "next/image";
import Link from "next/link";
import { cloneElement } from "react";
import ArticleCard from "@/components/ArticleCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import Button from "@/components/Button";
import ContactPerson from "@/components/ContactPerson";
import CornerFrame from "@/components/CornerFrame";
import CtaBanner from "@/components/CtaBanner";
import PageShell from "@/components/PageShell";
import Prose from "@/components/Prose";
import SectionHeading from "@/components/SectionHeading";
import ShareBar from "@/components/ShareBar";
import TocNav from "@/components/TocNav";
import { asset } from "@/lib/base-path";
import type { Article, ArticleBlock } from "@/lib/blog";
import { articlesFor, categoryLabel, formatDateFor } from "@/lib/blog-locale";
import type { Locale } from "@/lib/i18n";
import { revealDelay } from "@/lib/reveal";
import { articleFor, routesFor } from "@/lib/routes";
import { CARD } from "@/lib/styles";

/** "Wann sich eine Holding lohnt" → "wann-sich-eine-holding-lohnt" (H2 anchors for the table of contents) */
const anchor = (text: string) =>
  text
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function Block({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case "h2":
      return <h2 id={anchor(block.text)}>{block.text}</h2>;
    case "h3":
      return <h3>{block.text}</h3>;
    case "ul":
      return (
        <ul>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      );
    case "quote":
      return <blockquote>{block.text}</blockquote>;
    case "info":
      return (
        <div className="flex flex-col gap-[10px] border border-blue/20 bg-blue/5 p-[29px] backdrop-blur-glass">
          <p className="flex items-center gap-[10px] text-label font-bold text-blue uppercase">
            <span aria-hidden className="h-px w-5 shrink-0 bg-current" />
            {block.title}
          </p>
          <p>{block.text}</p>
        </div>
      );
    case "media":
      return (
        // photo at least 4:3; when the text column is taller, the photo stretches to its height (client's pick)
        <div className="grid gap-[30px] sm:grid-cols-2">
          <div className="relative overflow-hidden" data-reveal="curtain">
            <div aria-hidden className="aspect-[4/3]" />
            <Image src={block.image.src} alt={block.image.alt} fill sizes="(min-width: 1024px) 440px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="flex flex-col gap-5 self-center">
            <ul>
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {block.text && <p>{block.text}</p>}
          </div>
        </div>
      );
    default:
      return <p>{block.text}</p>;
  }
}

/**
 * CTA inside the article text (before the 2nd H2): offer + advisor photo. spaced like a text section (Prose).
 * Dark surface only behind the text; the photo (300 wide from 1180, 200 on the 960 / 660 steps, hidden on phones) stands 10 apart.
 */
function InlineCta({ locale }: { locale: Locale }) {
  const en = locale === "en";
  const ROUTES = routesFor(locale);
  return (
    <aside className="relative grid gap-[10px] text-white sm:grid-cols-[minmax(0,1fr)_200px] xl:grid-cols-[minmax(0,1fr)_300px]">
      <div className="flex flex-col gap-5 bg-dark p-[30px] max-sm:items-center max-sm:text-center">
        <div className="flex flex-col gap-[10px]">
          <p className="font-display text-h3 font-bold tracking-normal uppercase">
            {en ? "Tax advice" : "Steuerberatung,"} <span className="text-blue-light-new">{en ? "that thinks ahead" : "die mitdenkt"}</span>
          </p>
          {/* 16/24 on every step (client's pick; the size this text already had below 1280) */}
          <p className="text-[16px] leading-[24px] font-light tracking-[-0.03em] text-white/70">
            {en
              ? "We review your situation in a free initial consultation — in person or by video."
              : "Wir prüfen Ihre Situation im kostenlosen Erstgespräch — persönlich oder per Video."}
          </p>
        </div>
        <div className="flex max-sm:justify-center">
          <Button href={ROUTES.kontakt} size="sm">
            {en ? "Book a consultation" : "Erstgespräch vereinbaren"}
          </Button>
        </div>
      </div>
      <div className="relative overflow-hidden max-sm:hidden">
        <Image src="/images/team/karsten-ahlhoff.jpg" alt="" fill sizes="300px" className="object-cover object-top" />
      </div>
    </aside>
  );
}

/** Second, compact CTA further down the text (before the 4th H2, BeKa layout): title + button, no photo. */
function InlineCtaCompact({ locale }: { locale: Locale }) {
  const en = locale === "en";
  const ROUTES = routesFor(locale);
  return (
    <aside className="flex flex-col gap-5 bg-dark p-[30px] text-white max-sm:items-center max-sm:text-center md:flex-row md:items-center md:justify-between">
      <div className="flex flex-col gap-[10px]">
        <p className="font-display text-h3 font-bold tracking-normal uppercase">
          {en ? "Questions about" : "Fragen zu"} <span className="text-blue-light-new">{en ? "your case?" : "Ihrem Fall?"}</span>
        </p>
        <p className="text-[16px] leading-[24px] font-light tracking-[-0.03em] text-white/70">{en ? "We will get back to you within 24\u00a0hours." : "Wir melden uns innerhalb von 24\u00a0Stunden."}</p>
      </div>
      <div className="flex shrink-0">
        <Button href={ROUTES.kontakt} size="sm">
          {en ? "Book a consultation" : "Erstgespräch vereinbaren"}
        </Button>
      </div>
    </aside>
  );
}

/**
 * Single article (BeKa / Zypern structure in our design): breadcrumbs, title + meta, framed cover, key facts box,
 * text with an inline CTA and share bar; sticky sidebar with table of contents and contact person; related articles.
 */
/** Single article page body — /blog/<slug>/ and /en/blog/<slug>/. */
export default function ArticlePageContent({ article: a, locale = "de" }: { article: Article; locale?: Locale }) {
  const en = locale === "en";
  const ROUTES = routesFor(locale);
  const articleHref = (slug: string) => articleFor(locale, slug);

  const toc = a.body.filter((b) => b.type === "h2").map((b) => ({ id: anchor(b.text), label: b.text }));

  // same category first, then the newest others
  const related = articlesFor(locale).filter((x) => x.slug !== a.slug)
    .sort((x, y) => Number(y.category === a.category) - Number(x.category === a.category) || y.date.localeCompare(x.date))
    .slice(0, 3);

  return (
    <PageShell locale={locale}>
      {/* breadcrumbs placed as in the BeKa article (Figma kCVDYeCpCn6rTY716R7RQj 7440:13045 / 7447:2765): own row 20 under the header
          (70 / 80 / 110), above both columns, left from lg — centred below, like the article header (client's pick); title and table of contents start --hg below (60 on 1420 / 1180, 40 below — client's pick; BeKa 40) */}
      <Breadcrumbs
        items={[
          { label: en ? "Home" : "Startseite", href: ROUTES.home },
          { label: "Blog", href: ROUTES.blog },
          { label: a.title, href: articleHref(a.slug) },
        ]}
        className="container-site pt-[90px] md:pt-[100px] lg:pt-[130px]"
      />
      <div className="container-site grid gap-10 pt-(--hg) pb-[calc(var(--vs)*60px)] lg:grid-cols-[minmax(0,1fr)_320px] 2xl:grid-cols-[minmax(0,1fr)_380px] xl:gap-[60px] 2xl:gap-[100px]">
        <article aria-labelledby="page-title" className="flex min-w-0 flex-col gap-[30px]">
          {/* eyebrow / title / excerpt 10 apart, the meta row 20 below */}
          <header className="flex flex-col gap-5 max-lg:items-center max-lg:text-center">
            <div className="flex flex-col gap-[10px] max-lg:items-center">
              <p className="flex items-center gap-[10px] text-label font-bold text-blue uppercase" data-reveal>
                <span aria-hidden className="h-px w-5 bg-current" />
                {categoryLabel(locale, a.category)}
              </p>
              <h1 id="page-title" className="font-display text-h2 font-bold uppercase" data-reveal style={revealDelay(100)}>
                {a.title}
              </h1>
              <p className="max-w-[760px] text-lead tracking-[-0.03em] text-dark/80 max-xl:text-[16px] max-xl:leading-[24px]" data-reveal style={revealDelay(200)}>
                {a.excerpt}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-[14px] gap-y-3 text-[14px] leading-5 text-dark/60 max-lg:justify-center" data-reveal style={revealDelay(250)}>
              <span className="flex items-center gap-[10px]">
                {/* the header logo in small: white mark on the blue square with a white frame (the mark alone loses its white lines on white) */}
                <span className="grid size-10 shrink-0 place-items-center overflow-clip border-2 border-white bg-blue shadow-3">
                  <Image src="/images/header/logo-mark.svg" alt="" width={66} height={66} className="size-9" />
                </span>
                <span>
                  {en ? "Published by" : "Veröffentlicht von"} <strong className="font-bold text-dark">Dr. Ahlhoff GmbH</strong>
                </span>
              </span>
              <span aria-hidden className="h-px w-3 bg-current max-sm:hidden" />
              <time dateTime={a.date}>{formatDateFor(locale, a.date)}</time>
              <span aria-hidden className="h-px w-3 bg-current" />
              <span>{a.readingTime} {en ? "min read" : "Min. Lesezeit"}</span>
            </div>
          </header>

          <div className="relative aspect-[16/9] w-full" data-reveal="fade" style={revealDelay(300)}>
            <CornerFrame className="absolute inset-0" />
            <div className="absolute inset-[calc(var(--s)*20px)] overflow-hidden max-lg:inset-[14px]" data-reveal="curtain">
              <Image src={a.image.src} alt={a.image.alt} fill priority sizes="(min-width: 1024px) 900px, 100vw" className="object-cover" />
            </div>
          </div>

          {/* key facts → text 40 */}
          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-4 bg-blue p-[30px] text-white md:p-10" data-reveal>
              <p className="font-display text-h3 font-bold uppercase">
                {en ? "Key points at a glance" : "Das Wichtigste in Kürze"}
              </p>
              <ul className="flex flex-col gap-[10px]">
                {a.summary.map((s) => (
                  <li key={s} className="flex gap-[14px] leading-[26px] tracking-[-0.03em] text-white/90 xl:text-[18px]">
                    {/* dash centred on the first 26px line */}
                    <span aria-hidden className="flex h-[26px] shrink-0 items-center">
                      <span className="h-[1.5px] w-3 bg-white" />
                    </span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* the inline CTA before the 2nd H2, the compact one before the 4th (long articles) */}
            <Prose before={{ 1: <InlineCta locale={locale} />, 3: <InlineCtaCompact locale={locale} /> }} data-reveal>
              {a.body.map((b, i) => cloneElement(Block({ block: b }), { key: i }))}
            </Prose>
          </div>

          <ShareBar title={a.title} />

          <p className="max-lg:text-center">
            {/* client's pick (Z3): the slider arrow (tinted through a mask), nudges left on hover */}
            <Link href={ROUTES.blog} className="group inline-flex items-center gap-[10px] font-bold text-blue transition-colors hover:text-red-dark">
              <span
                aria-hidden
                className="block h-[14.3536px] w-[15.8107px] shrink-0 bg-current transition-transform group-hover:-translate-x-1"
                style={{ mask: `url(${asset("/images/specializations/arrow-prev.svg")}) center / 100% 100% no-repeat` }}
              />
              {en ? "Back to overview" : "Zurück zur Übersicht"}
            </Link>
          </p>
        </article>

        <aside aria-label={en ? "Contents and contact" : "Inhalt und Kontakt"} className="flex flex-col gap-[10px] lg:sticky lg:top-[110px] lg:self-start">
          {toc.length > 1 && (
            <div className={`${CARD} p-[30px] max-lg:hidden`} data-reveal style={revealDelay(150)}>
              <TocNav items={toc} />
            </div>
          )}
          <div data-reveal style={revealDelay(250)}>
            <ContactPerson locale={locale} />
          </div>
        </aside>
      </div>

      <section aria-labelledby="related-title" className="py-[calc(var(--vs)*60px)]">
        <div className="container-site flex flex-col gap-(--hg)">
          <SectionHeading
            id="related-title"
            eyebrow={en ? "Read more" : "Weiterlesen"}
            title={
              <>
                {en ? "You might" : "Das könnte Sie"} <span className="text-blue">{en ? "also be interested in" : "auch interessieren"}</span>
              </>
            }
          />
          <ul className="grid gap-[10px] md:grid-cols-2 xl:grid-cols-3">
            {related.map((r, i) => (
              <li key={r.slug} className={i === 2 ? "md:max-xl:hidden" : ""} data-reveal style={revealDelay(i * 100)}>
                <ArticleCard article={r} headingLevel="h3" locale={locale} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBanner locale={locale} />
    </PageShell>
  );
}
