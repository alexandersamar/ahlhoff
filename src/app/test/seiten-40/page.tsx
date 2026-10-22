import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import Pages40 from "./Pages40";

/* TEST PAGE (not linked, noindex): the blog pagination with 40 pages + 3 phone fixes. Delete before launch. */
export const metadata: Metadata = { title: "Test – 40 Seiten", robots: { index: false, follow: false } };

export default function Seiten40Page() {
  return (
    <PageShell>
      <div className="container-site pt-[110px] pb-(--hg) md:pt-[140px] lg:pt-[190px] 2xl:pt-[210px]">
        <h1 className="font-display text-h2 font-bold uppercase">
          Тест: <span className="text-blue">40 сторінок</span>
        </h1>
        <p className="mt-[10px] max-w-[760px] text-lead text-dark/80 max-xl:text-[16px] max-xl:leading-[24px]">
          Поточна пагінація блогу, коли сторінок 40, і три варіанти для телефону. Усе клікабельне. Справа — рамка завширшки 350 px, скільки місця
          є на телефоні 390 (червона лінія — її край).
        </p>
      </div>
      <Pages40 />
      <div className="pb-[calc(var(--vs)*120px)]" />
    </PageShell>
  );
}
