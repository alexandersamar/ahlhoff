import type { Metadata } from "next";
import ArticleCard from "@/components/ArticleCard";
import BlogArchive from "@/components/BlogArchive";
import CtaBanner from "@/components/CtaBanner";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import { ARTICLES } from "@/lib/blog";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Blog – Dr. Ahlhoff GmbH Steuerberatung Berlin",
  description: "Steuer-News, Praxistipps und Neuigkeiten aus der Kanzlei Dr. Ahlhoff GmbH in Berlin-Charlottenburg.",
};

export default function BlogPage() {
  const articles = [...ARTICLES].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <PageShell>
      <PageHero
        crumbs={[
          { label: "Startseite", href: ROUTES.home },
          { label: "Blog", href: ROUTES.blog },
        ]}
        eyebrow="Blog & News"
        title={
          <>
            Steuerwissen, <span className="text-blue">kompakt erklärt</span>
          </>
        }
        intro="Gesetzesänderungen, Fristen und Gestaltungsideen — verständlich aufbereitet für Unternehmer, Freiberufler und Privatpersonen."
      />
      <section aria-label="Alle Artikel" className="py-[calc(var(--vs)*120px)]">
        <div className="container-site">
          <BlogArchive
            items={articles.map((a) => ({ slug: a.slug, category: a.category, card: <ArticleCard article={a} /> }))}
          />
        </div>
      </section>
      <CtaBanner />
    </PageShell>
  );
}
