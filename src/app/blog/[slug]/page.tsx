import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import ArticleCard from "@/components/ArticleCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import Button from "@/components/Button";
import ContactPerson from "@/components/ContactPerson";
import CornerFrame from "@/components/CornerFrame";
import CtaBanner from "@/components/CtaBanner";
import PageShell from "@/components/PageShell";
import SectionHeading from "@/components/SectionHeading";
import ShareBar from "@/components/ShareBar";
import TocNav from "@/components/TocNav";
import { ARTICLES, articleBySlug, formatDate, type ArticleBlock } from "@/lib/blog";
import { revealDelay } from "@/lib/reveal";
import { article as articleHref, ROUTES } from "@/lib/routes";
import { CARD } from "@/lib/styles";

export const dynamicParams = false;

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata(props: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const a = articleBySlug(slug);
  if (!a) return {};
  return { title: `${a.title} – Dr. Ahlhoff GmbH`, description: a.excerpt };
}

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
        <div className="grid items-center gap-[30px] sm:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden" data-reveal="curtain">
            <Image src={block.image.src} alt={block.image.alt} fill sizes="(min-width: 1024px) 440px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="flex flex-col gap-5">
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
 * One text section with flex gaps instead of margins: blocks 20 apart (also after a heading), 30 before each H3 — the H3
 * starts a sub-group. A section whose H2 is directly followed by an H3 keeps the 20 after the H2.
 */
function Flow({ blocks }: { blocks: ArticleBlock[] }) {
  const groups: ArticleBlock[][] = [[]];
  for (const b of blocks) {
    if (b.type === "h3") groups.push([b]);
    else groups[groups.length - 1].push(b);
  }
  const [head, ...subs] = groups;
  const group = (g: ArticleBlock[], key: number) => (
    <div key={key} className="flex flex-col gap-5">
      {g.map((b, i) => (
        <Block key={i} block={b} />
      ))}
    </div>
  );
  if (!subs.length) return group(head, 0);
  if (head.length === 1 && head[0].type === "h2")
    return (
      <div className="flex flex-col gap-5">
        <Block block={head[0]} />
        <div className="flex flex-col gap-[30px]">{subs.map((g, i) => group(g, i))}</div>
      </div>
    );
  return (
    <div className="flex flex-col gap-[30px]">
      {head.length > 0 && group(head, -1)}
      {subs.map((g, i) => group(g, i))}
    </div>
  );
}

/**
 * CTA inside the article text (before the 2nd H2): offer + advisor photo. 50 above and below = the gap between the text sections.
 * Dark surface only behind the text; the photo (300 wide, hidden on phones) stands 10 apart on the page.
 */
function InlineCta() {
  return (
    <aside className="relative grid gap-[10px] text-white sm:grid-cols-[minmax(0,1fr)_300px]">
      <div className="flex flex-col gap-5 bg-dark p-[30px] max-sm:items-center max-sm:text-center">
        <div className="flex flex-col gap-[10px]">
          <p className="font-display text-h3 font-bold tracking-normal uppercase">
            Steuerberatung, <span className="text-blue-light-new">die mitdenkt</span>
          </p>
          {/* 16/24 on every step (client's pick; the size this text already had below 1280) */}
          <p className="text-[16px] leading-[24px] font-light tracking-[-0.03em] text-white/70">
            Wir prüfen Ihre Situation im kostenlosen Erstgespräch — persönlich oder per Video.
          </p>
        </div>
        <div className="flex max-sm:justify-center">
          <Button href={ROUTES.kontakt} size="sm">
            Erstgespräch vereinbaren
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
function InlineCtaCompact() {
  return (
    <aside className="flex flex-col gap-5 bg-dark p-[30px] text-white max-sm:items-center max-sm:text-center md:flex-row md:items-center md:justify-between">
      <div className="flex flex-col gap-[10px]">
        <p className="font-display text-h3 font-bold tracking-normal uppercase">
          Fragen zu <span className="text-blue-light-new">Ihrem Fall?</span>
        </p>
        <p className="text-[16px] leading-[24px] font-light tracking-[-0.03em] text-white/70">Wir melden uns innerhalb von 24&nbsp;Stunden.</p>
      </div>
      <div className="flex shrink-0">
        <Button href={ROUTES.kontakt} size="sm">
          Erstgespräch vereinbaren
        </Button>
      </div>
    </aside>
  );
}

/**
 * Single article (BeKa / Zypern structure in our design): breadcrumbs, title + meta, framed cover, key facts box,
 * text with an inline CTA and share bar; sticky sidebar with table of contents and contact person; related articles.
 */
export default async function ArticlePage(props: PageProps<"/blog/[slug]">) {
  const { slug } = await props.params;
  const a = articleBySlug(slug);
  if (!a) notFound();

  const toc = a.body.filter((b) => b.type === "h2").map((b) => ({ id: anchor(b.text), label: b.text }));
  // the text in sections: the blocks before the first H2, then one section per H2
  const intro: ArticleBlock[] = [];
  const sections: ArticleBlock[][] = [];
  for (const b of a.body) {
    if (b.type === "h2") sections.push([b]);
    else (sections.length ? sections[sections.length - 1] : intro).push(b);
  }

  // same category first, then the newest others
  const related = ARTICLES.filter((x) => x.slug !== a.slug)
    .sort((x, y) => Number(y.category === a.category) - Number(x.category === a.category) || y.date.localeCompare(x.date))
    .slice(0, 3);

  return (
    <PageShell>
      {/* breadcrumbs placed as in the BeKa article (Figma kCVDYeCpCn6rTY716R7RQj 7440:13045 / 7447:2765): own row 20 under the header
          (70 / 80 / 110), above both columns, left from lg — centred below, like the article header (client's pick); title and table of contents start --hg below (60 on 1420 / 1180, 40 below — client's pick; BeKa 40) */}
      <Breadcrumbs
        items={[
          { label: "Startseite", href: ROUTES.home },
          { label: "Blog", href: ROUTES.blog },
          { label: a.title, href: articleHref(a.slug) },
        ]}
        className="container-site pt-[90px] md:pt-[100px] lg:pt-[130px]"
      />
      <div className="container-site grid gap-10 pt-(--hg) pb-[calc(var(--vs)*60px)] lg:grid-cols-[minmax(0,1fr)_calc(var(--s)*380px)] xl:gap-[60px] 2xl:gap-[100px]">
        <article aria-labelledby="page-title" className="flex min-w-0 flex-col gap-[30px]">
          {/* eyebrow / title / excerpt 10 apart, the meta row 20 below */}
          <header className="flex flex-col gap-5 max-lg:items-center max-lg:text-center">
            <div className="flex flex-col gap-[10px] max-lg:items-center">
              <p className="flex items-center gap-[10px] text-label font-bold text-blue uppercase" data-reveal>
                <span aria-hidden className="h-px w-5 bg-current" />
                {a.category}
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
                  Veröffentlicht von <strong className="font-bold text-dark">Dr. Ahlhoff GmbH</strong>
                </span>
              </span>
              <span aria-hidden className="h-px w-3 bg-current max-sm:hidden" />
              <time dateTime={a.date}>{formatDate(a.date)}</time>
              <span aria-hidden className="h-px w-3 bg-current" />
              <span>{a.readingTime} Min. Lesezeit</span>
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
                Das Wichtigste in Kürze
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

            {/* text sections (one per H2) 50 apart; the inline CTA before the 2nd section, the compact one before the 4th (long articles) */}
            <div className="prose-site prose-gaps flex flex-col gap-[50px]" data-reveal>
              {intro.length > 0 && <Flow blocks={intro} />}
              {sections.map((blocks, k) => (
                <Fragment key={k}>
                  {k === 1 && <InlineCta />}
                  {k === 3 && <InlineCtaCompact />}
                  <Flow blocks={blocks} />
                </Fragment>
              ))}
            </div>
          </div>

          <ShareBar title={a.title} />

          <p className="max-lg:text-center">
            <Link href={ROUTES.blog} className="font-bold text-blue transition-colors hover:text-red-dark">
              ← Zurück zur Übersicht
            </Link>
          </p>
        </article>

        <aside aria-label="Inhalt und Kontakt" className="flex flex-col gap-[10px] lg:sticky lg:top-[110px] lg:self-start">
          {toc.length > 1 && (
            <div className={`${CARD} p-[30px] max-lg:hidden`} data-reveal style={revealDelay(150)}>
              <TocNav items={toc} />
            </div>
          )}
          <div data-reveal style={revealDelay(250)}>
            <ContactPerson />
          </div>
        </aside>
      </div>

      <section aria-labelledby="related-title" className="py-[calc(var(--vs)*60px)]">
        <div className="container-site flex flex-col gap-(--hg)">
          <SectionHeading
            id="related-title"
            eyebrow="Weiterlesen"
            title={
              <>
                Das könnte Sie <span className="text-blue">auch interessieren</span>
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

      <CtaBanner />
    </PageShell>
  );
}
