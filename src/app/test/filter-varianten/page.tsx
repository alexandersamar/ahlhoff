import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { ARTICLES, CATEGORIES } from "@/lib/blog";
import FilterVariants from "./FilterVariants";

/*
 * TEST PAGE (not linked, noindex): the two finalists for the blog's category filter (10a, 10h), live. Delete before launch.
 */
export const metadata: Metadata = { title: "Test – Blog-Filter", robots: { index: false, follow: false } };

export default function FilterVariantenPage() {
  const real = CATEGORIES.map((c) => ({ key: c as string, label: c as string, count: ARTICLES.filter((a) => a.category === c).length }));
  // TEMPORARY: 10 made-up topics to see the filter with many entries (test page only)
  const extra = [
    ["Umsatzsteuer", 4], ["Lohn & Gehalt", 3], ["Immobilien", 5], ["Erbschaft & Schenkung", 2], ["Existenzgründung", 3],
    ["Freiberufler", 6], ["Internationales Steuerrecht", 1], ["Betriebsprüfung", 2], ["Fristen & Termine", 8], ["Kanzlei-News", 4],
  ].map(([label, count]) => ({ key: label as string, label: label as string, count: count as number }));
  const all = [...real, ...extra];
  const topics = [{ key: null, label: "Alle Themen", count: all.reduce((n, t) => n + t.count, 0) }, ...all];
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
