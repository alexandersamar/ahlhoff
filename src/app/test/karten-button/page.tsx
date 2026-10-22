import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { articlesByDate } from "@/lib/blog";
import CardButtonVariants from "./CardButtonVariants";

/* TEST PAGE (not linked, noindex): 10 designs of the "Weiterlesen" button in the article cards. Delete before launch. */
export const metadata: Metadata = { title: "Test – Karten-Button", robots: { index: false, follow: false } };

export default function CardButtonTestPage() {
  const articles = articlesByDate().slice(1, 4);
  return (
    <PageShell>
      <div className="container-site pt-[110px] pb-(--hg) md:pt-[140px] lg:pt-[190px] 2xl:pt-[210px]">
        <h1 className="font-display text-h2 font-bold uppercase">
          Тест: <span className="text-blue">кнопка в картках</span>
        </h1>
        <p className="mt-[10px] max-w-[760px] text-lead text-dark/80 max-xl:text-[16px] max-xl:leading-[24px]">
          10 варіантів «Weiterlesen» у картках статей. Стрілки — ті самі файли, що в кнопках сайту. Наведіть на картку, щоб побачити hover.
        </p>
      </div>
      <CardButtonVariants articles={articles} />
      <div className="pb-[calc(var(--vs)*120px)]" />
    </PageShell>
  );
}
