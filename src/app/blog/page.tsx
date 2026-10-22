import type { Metadata } from "next";
import ArticleCard, { ArticleFeature } from "@/components/ArticleCard";
import BlogArchive from "@/components/BlogArchive";
import CtaBanner from "@/components/CtaBanner";
import { PageHeader } from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import { ARTICLES } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog – Dr. Ahlhoff GmbH Steuerberatung Berlin",
  description: "Steuer-News, Praxistipps und Neuigkeiten aus der Kanzlei Dr. Ahlhoff GmbH in Berlin-Charlottenburg.",
};

export default function BlogPage() {
  const articles = [...ARTICLES].sort((a, b) => b.date.localeCompare(a.date));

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
            items={articles.map((a) => ({ slug: a.slug, category: a.category, card: <ArticleCard article={a} />, feature: <ArticleFeature article={a} /> }))}
          />
        </div>
      </section>
      <CtaBanner />
    </PageShell>
  );
}
