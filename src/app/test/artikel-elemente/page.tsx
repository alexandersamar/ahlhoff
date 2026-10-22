import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import ArticleElementVariants from "./ArticleElementVariants";

/* TEST PAGE (not linked, noindex): 10 designs each for the article's contact card, "Link kopieren" and the back link. Delete before launch. */
export const metadata: Metadata = { title: "Test – Artikel-Elemente", robots: { index: false, follow: false } };

export default function ArtikelElementePage() {
  return (
    <PageShell>
      <div className="container-site pt-[110px] pb-(--hg) md:pt-[140px] lg:pt-[190px] 2xl:pt-[210px]">
        <h1 className="font-display text-h2 font-bold uppercase">
          Тест: <span className="text-blue">елементи статті</span>
        </h1>
        <p className="mt-[10px] max-w-[760px] text-lead text-dark/80 max-xl:text-[16px] max-xl:leading-[24px]">
          По 10 варіантів для картки контактної особи (у ширину бокової колонки), кнопки «Link kopieren» (на темній смузі «Artikel teilen») і
          посилання «Zurück zur Übersicht». Наведіть, щоб побачити hover; «Link kopieren» справді копіює.
        </p>
      </div>
      <ArticleElementVariants />
      <div className="pb-[calc(var(--vs)*120px)]" />
    </PageShell>
  );
}
