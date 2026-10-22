import type { Metadata } from "next";
import Image from "next/image";
import PageShell from "@/components/PageShell";
import { PROPOSALS, ROWS } from "./data";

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
      <section aria-label="Заміни" className="container-site flex flex-col gap-[30px] pb-(--hg)">
        <h2 className="font-display text-h3 font-bold uppercase">
          Заміни для трьох фото <span className="text-blue">«із застереженням»</span>
        </h2>
        <ul className="grid gap-[30px] xl:grid-cols-3">
          {PROPOSALS.map((p, i) => (
            <li key={p.href} className="flex flex-col gap-4 border border-blue/20 bg-white p-5">
              <span className="font-bold">{p.where}</span>
              <span className="grid grid-cols-2 gap-[10px]">
                <span className="flex flex-col gap-2">
                  <span className="relative block aspect-[4/3] overflow-hidden bg-dark/5">
                    <Image src={p.current} alt="" fill sizes="220px" className="object-cover" />
                  </span>
                  <span className="text-[13px] text-dark/60">Зараз</span>
                </span>
                <a href={p.href} target="_blank" rel="noopener noreferrer" className="group flex flex-col gap-2">
                  <span className="relative block aspect-[4/3] overflow-hidden border-2 border-blue">
                    {/* eslint-disable-next-line @next/next/no-img-element -- remote stock thumbnail, test page only */}
                    <img src={p.src} alt="" className="absolute inset-0 size-full object-cover" />
                    <span className="absolute top-2 left-2 bg-blue px-2 py-1 text-[12px] font-bold text-white">Z{i + 1}</span>
                  </span>
                  <span className="text-[13px] font-bold text-blue underline underline-offset-2 group-hover:text-red-dark">Пропозиція — відкрити на Magnific ↗</span>
                </a>
              </span>
              <span className="text-[14px] leading-5 text-dark/80">{p.note}</span>
            </li>
          ))}
        </ul>
      </section>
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
