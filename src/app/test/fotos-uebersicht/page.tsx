import type { Metadata } from "next";
import Image from "next/image";
import PageShell from "@/components/PageShell";
import { ROWS } from "./data";

/* TEST PAGE (not linked, noindex): every photo on the site, its place, the license in ~/Desktop/photo and a fit verdict. Delete when done. */
export const metadata: Metadata = { title: "Test – Fotos auf der Website", robots: { index: false, follow: false } };

const VERDICT = {
  ok: { label: "Підходить", cls: "bg-blue text-white" },
  warn: { label: "Із застереженням", cls: "bg-yellow text-dark" },
  bad: { label: "Не підходить", cls: "bg-red text-white" },
};

export default function FotosUebersichtPage() {
  const groups = [...new Set(ROWS.map((r) => r.group))];
  const licensed = ROWS.filter((r) => r.license).length;
  return (
    <PageShell>
      <div className="container-site flex flex-col gap-[10px] pt-[110px] pb-(--hg) md:pt-[140px] lg:pt-[190px] 2xl:pt-[210px]">
        <h1 className="font-display text-h2 font-bold uppercase">
          Тест: <span className="text-blue">усі фото на сайті</span>
        </h1>
        <p className="max-w-[860px] text-lead text-dark/80 max-xl:text-[16px] max-xl:leading-[24px]">
          {ROWS.length} фото: {licensed} мають ліцензію у Desktop/photo (усі — Premium, без підпису автора), {ROWS.length - licensed} без ліцензії
          — це власні фото фірми (команда, офіс) і карта. Під кожним фото: де воно стоїть, ліцензія і чи підходить воно для свого місця.
        </p>
      </div>
      <div className="container-site flex flex-col gap-(--hg) pb-[calc(var(--vs)*120px)]">
        {groups.map((g) => (
          <section key={g} aria-label={g} className="flex flex-col gap-[30px] border-t border-dark/10 pt-(--hg)">
            <h2 className="font-display text-h3 font-bold uppercase">{g}</h2>
            <ul className="grid gap-[10px] md:grid-cols-2 xl:grid-cols-3">
              {ROWS.filter((r) => r.group === g).map((r) => (
                <li key={r.src + r.where} className="flex flex-col gap-4 border border-blue/20 bg-white p-5">
                  <span className="relative block aspect-[4/3] overflow-hidden bg-dark/5">
                    <Image src={r.src} alt="" fill sizes="420px" className="object-contain" />
                    <span className={`absolute top-2 left-2 px-2 py-1 text-[12px] font-bold ${VERDICT[r.verdict].cls}`}>{VERDICT[r.verdict].label}</span>
                  </span>
                  <span className="flex flex-col gap-2 text-[14px] leading-5">
                    <span className="font-bold text-dark">{r.where}</span>
                    <span className="text-dark/60">
                      {r.src.replace("/images/", "")} · {r.size}
                    </span>
                    {r.license ? (
                      <span className="text-blue">✓ Ліцензія: {r.license.title}</span>
                    ) : (
                      <span className="text-red">✗ Ліцензії в папці немає (власне фото / карта)</span>
                    )}
                    <span className="text-dark/80">{r.note}</span>
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </PageShell>
  );
}
