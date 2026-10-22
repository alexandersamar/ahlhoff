import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import PaginationVariants from "./PaginationVariants";

/* TEST PAGE (not linked, noindex): 10 pagination designs for the blog. Delete before launch. */
export const metadata: Metadata = { title: "Test – Pagination", robots: { index: false, follow: false } };

export default function PaginationTestPage() {
  return (
    <PageShell>
      <div className="container-site pt-[110px] pb-(--hg) md:pt-[140px] lg:pt-[190px] 2xl:pt-[210px]">
        <h1 className="font-display text-h2 font-bold uppercase">
          Тест: <span className="text-blue">пагінація блогу</span>
        </h1>
        <p className="mt-[10px] max-w-[760px] text-lead text-dark/80 max-xl:text-[16px] max-xl:leading-[24px]">
          10 нових варіантів. Усі клікабельні. Перемикач нижче змінює кількість сторінок, щоб було видно, як варіант поводиться, коли статей багато.
        </p>
      </div>
      <PaginationVariants />
      <div className="pb-[calc(var(--vs)*120px)]" />
    </PageShell>
  );
}
