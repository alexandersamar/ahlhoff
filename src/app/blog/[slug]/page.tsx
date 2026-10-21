import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleCard from "@/components/ArticleCard";
import Button from "@/components/Button";
import CtaBanner from "@/components/CtaBanner";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import SectionHeading from "@/components/SectionHeading";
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

function Block({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case "h2":
      return <h2>{block.text}</h2>;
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
    case "quote":
      return <blockquote>{block.text}</blockquote>;
    default:
      return <p>{block.text}</p>;
  }
}

/** Single article: hero with meta + cover, prose body with a sticky contact card, related articles, CTA. */
export default async function ArticlePage(props: PageProps<"/blog/[slug]">) {
  const { slug } = await props.params;
  const a = articleBySlug(slug);
  if (!a) notFound();

  // same category first, then the newest others
  const related = ARTICLES.filter((x) => x.slug !== a.slug)
    .sort((x, y) => Number(y.category === a.category) - Number(x.category === a.category) || y.date.localeCompare(x.date))
    .slice(0, 3);

  return (
    <PageShell>
      <PageHero
        crumbs={[
          { label: "Startseite", href: ROUTES.home },
          { label: "Blog", href: ROUTES.blog },
          { label: a.title, href: articleHref(a.slug) },
        ]}
        eyebrow={a.category}
        title={a.title}
        intro={a.excerpt}
        image={a.image}
      >
        <p className="flex flex-wrap items-center gap-x-[10px] gap-y-1 text-[14px] leading-5 text-dark/60 max-lg:justify-center" data-reveal style={revealDelay(250)}>
          <time dateTime={a.date}>{formatDate(a.date)}</time>
          <span aria-hidden className="h-px w-3 bg-current" />
          <span>{a.readingTime} Min. Lesezeit</span>
        </p>
      </PageHero>

      <section aria-label="Artikel" className="py-[calc(var(--vs)*120px)]">
        <div className="container-site grid gap-(--hg) lg:grid-cols-[minmax(0,1fr)_calc(var(--s)*420px)] lg:gap-x-10 xl:gap-x-[60px] 2xl:gap-x-[100px]">
          <article className="prose-site max-w-[860px]" data-reveal>
            {a.body.map((block, i) => (
              <Block key={i} block={block} />
            ))}
            <p className="mt-[50px]">
              <Link href={ROUTES.blog}>← Zurück zur Übersicht</Link>
            </p>
          </article>

          <aside aria-label="Kontakt" className="lg:sticky lg:top-[110px] lg:self-start" data-reveal style={revealDelay(150)}>
            <div className={`${CARD} flex flex-col gap-5 p-[30px] max-lg:items-center max-lg:text-center`}>
              <span className="relative size-20 overflow-hidden rounded-full">
                <Image src="/images/team/karsten-ahlhoff.jpg" alt="" fill sizes="80px" className="object-cover object-top" />
              </span>
              <div className="flex flex-col gap-[10px]">
                <h2 className="font-display text-h3 font-bold uppercase">Fragen zu diesem Thema?</h2>
                <p className="leading-[26px] tracking-[-0.03em] text-dark/60">
                  Wir prüfen, was die Änderungen für Sie bedeuten — persönlich, verständlich und mit konkreten Empfehlungen.
                </p>
              </div>
              <div className="flex flex-col gap-[10px] max-lg:items-center">
                <Button href={ROUTES.kontakt} size="sm">
                  Erstgespräch vereinbaren
                </Button>
                <a href="tel:+49303069850" className="font-bold text-blue transition-colors hover:text-red-dark">
                  (030) 306985-0
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section aria-labelledby="related-title" className="pb-[calc(var(--vs)*60px)]">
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
