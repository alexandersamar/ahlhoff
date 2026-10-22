import ArticleCard, { ArticleFeature } from "@/components/ArticleCard";
import BlogArchive from "@/components/BlogArchive";
import CtaBanner from "@/components/CtaBanner";
import { PageHeader } from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import { articlesByDate } from "@/lib/blog";

/** Blog archive page `page` (1-based): /blog/ and /blog/seite/<n>/ share this layout. */
export default function BlogIndex({ page }: { page: number }) {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Blog & News"
        title={
          <>
            Steuerwissen, <span className="text-blue">kompakt erklärt</span>
          </>
        }
        intro="Gesetzesänderungen, Fristen und Gestaltungsideen — verständlich aufbereitet für Unternehmer, Freiberufler und Privatpersonen."
        // 960 step: intro at most 660 wide
        introClassName="lg:max-xl:max-w-[660px]"
      />
      <section aria-label="Alle Artikel" className="pb-[calc(var(--vs)*60px)]">
        <div className="container-site">
          <BlogArchive
            page={page}
            items={articlesByDate().map((a) => ({
              slug: a.slug,
              category: a.category,
              card: <ArticleCard article={a} />,
              feature: <ArticleFeature article={a} />,
            }))}
          />
        </div>
      </section>
      <CtaBanner />
    </PageShell>
  );
}
