import type { Metadata } from "next";
import { ArticleFeature } from "@/components/ArticleCard";
import PageShell from "@/components/PageShell";
import { ARTICLES, CATEGORIES } from "@/lib/blog";
import FilterColours from "./FilterColours";

/*
 * TEST PAGE (not linked, noindex): 10 panel colours for the blog filter (10h), each above the real feature card (30 apart,
 * as on /blog/) so the contrast to the articles shows. Delete before launch.
 */
export const metadata: Metadata = { title: "Test – Filter-Farben", robots: { index: false, follow: false } };

export default function FilterFarbenPage() {
  const sorted = [...ARTICLES].sort((a, b) => b.date.localeCompare(a.date));
  const topics = [
    { key: null, label: "Alle Themen", count: ARTICLES.length },
    ...CATEGORIES.map((c) => ({ key: c as string, label: c as string, count: ARTICLES.filter((a) => a.category === c).length })),
  ];
  return (
    <PageShell>
      <div className="container-site pt-[110px] pb-(--hg) md:pt-[140px] lg:pt-[190px] 2xl:pt-[210px]">
        <h1 className="font-display text-h2 font-bold uppercase">
          Тест: <span className="text-blue">колір панелі фільтра</span>
        </h1>
        <p className="mt-[10px] max-w-[760px] text-lead text-dark/80 max-xl:text-[16px] max-xl:leading-[24px]">
          10 кольорів панелі «Thema». Під кожним — справжня картка статті на тій самій відстані, що в блозі, щоб було видно контраст.
        </p>
      </div>
      <FilterColours topics={topics} feature={<ArticleFeature article={sorted[0]} />} />
      <div className="pb-[calc(var(--vs)*120px)]" />
    </PageShell>
  );
}
