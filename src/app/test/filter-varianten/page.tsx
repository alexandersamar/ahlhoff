import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { ARTICLES, CATEGORIES } from "@/lib/blog";
import FilterVariants from "./FilterVariants";

/*
 * TEST PAGE (not linked, noindex): the two finalists for the blog's category filter (10a, 10h), live. Delete before launch.
 */
export const metadata: Metadata = { title: "Test – Blog-Filter", robots: { index: false, follow: false } };

export default function FilterVariantenPage() {
  const topics = [
    { key: null, label: "Alle Themen", count: ARTICLES.length },
    ...CATEGORIES.map((c) => ({ key: c, label: c, count: ARTICLES.filter((a) => a.category === c).length })),
  ];
  return (
    <PageShell>
      <div className="container-site pt-[110px] pb-(--hg) md:pt-[140px] lg:pt-[190px] 2xl:pt-[210px]">
        <h1 className="font-display text-h2 font-bold uppercase">
          Test: <span className="text-blue">Blog-Filter</span>
        </h1>
        <p className="mt-[10px] max-w-[760px] text-lead text-dark/80 max-xl:text-[16px] max-xl:leading-[24px]">
          Die zwei Finalisten zum Vergleich: 10a und 10h. Beide sind klickbar; rechts steht, wie viele Artikel angezeigt würden.
        </p>
      </div>
      <FilterVariants topics={topics} />
      <div className="pb-[calc(var(--vs)*120px)]" />
    </PageShell>
  );
}
