import ArticleCard, { ArticleFeature } from "@/components/ArticleCard";
import BlogArchive from "@/components/BlogArchive";
import CtaBanner from "@/components/CtaBanner";
import { PageHeader } from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import { articlesByDateFor } from "@/lib/blog-locale";
import type { Locale } from "@/lib/i18n";

/** Blog archive page `page` (1-based): /blog/ and /blog/seite/<n>/ share this layout. */
export default function BlogIndex({ page, locale = "de" }: { page: number; locale?: Locale }) {
  const en = locale === "en";
  return (
    <PageShell locale={locale}>
      <PageHeader
        eyebrow="Blog & News"
        title={
          en ? (
            <>
              Tax know-how, <span className="text-blue">explained concisely</span>
            </>
          ) : (
            <>
              Steuerwissen, <span className="text-blue">kompakt erklärt</span>
            </>
          )
        }
        intro={
          en
            ? "Changes in the law, deadlines and planning ideas — clearly explained for entrepreneurs, freelancers and private individuals."
            : "Gesetzesänderungen, Fristen und Gestaltungsideen — verständlich aufbereitet für Unternehmer, Freiberufler und Privatpersonen."
        }
        // 960 step: intro at most 660 wide
        introClassName="lg:max-xl:max-w-[660px]"
      />
      <section aria-label={en ? "All articles" : "Alle Artikel"} className="pb-[calc(var(--vs)*60px)]">
        <div className="container-site">
          <BlogArchive
            page={page}
            items={articlesByDateFor(locale).map((a) => ({
              slug: a.slug,
              category: a.category,
              card: <ArticleCard article={a} locale={locale} />,
              feature: <ArticleFeature article={a} locale={locale} />,
            }))}
          />
        </div>
      </section>
      <CtaBanner locale={locale} />
    </PageShell>
  );
}
