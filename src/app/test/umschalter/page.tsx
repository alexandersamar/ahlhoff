import type { Metadata } from "next";
import Toggles from "./Toggles";

/* TEST PAGE (not linked, noindex): 10 designs for the form's Unternehmen / Privatperson switch. Delete when done. */
export const metadata: Metadata = { title: "Test – Umschalter", robots: { index: false, follow: false } };

export default function UmschalterPage() {
  return (
    <main className="subpage flex flex-col">
      <div className="container-site flex flex-col gap-[10px] pt-[110px] pb-(--hg) md:pt-[140px] lg:pt-[190px] 2xl:pt-[210px]">
        <h1 className="font-display text-h2 font-bold uppercase">
          Тест: <span className="text-blue">Unternehmen / Privatperson</span>
        </h1>
        <p className="max-w-[860px] text-lead text-dark/80 max-xl:text-[16px] max-xl:leading-[24px]">
          10 варіантів перемикача на синьому фоні форми, у її ширину. Усі клікабельні.
        </p>
      </div>
      <Toggles />
    </main>
  );
}
