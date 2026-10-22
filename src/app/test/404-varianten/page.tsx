import type { Metadata } from "next";
import type { ReactNode } from "react";
import Button from "@/components/Button";
import CornerFrame from "@/components/CornerFrame";
import PageShell from "@/components/PageShell";
import { ROUTES } from "@/lib/routes";

/*
 * TEST PAGE (not linked, noindex): 10 ideas for the 404 page, built from homepage parts and the firm's world (tax notice,
 * receipt, calculator, file folder, stamp, paragraph). Each block stands for the whole page body. Delete before launch.
 */
export const metadata: Metadata = { title: "Test – 404", robots: { index: false, follow: false } };

const Actions = ({ center = true }: { center?: boolean }) => (
  <div className={`flex flex-wrap gap-[10px] max-md:flex-col max-md:items-center ${center ? "justify-center" : ""}`}>
    <Button href={ROUTES.home} className="max-md:px-[30px] max-md:text-[16px] max-md:leading-[20px]">
      Zur Startseite
    </Button>
    <Button href={ROUTES.kontakt} variant="outline" className="max-md:px-[29px] max-md:text-[16px] max-md:leading-[20px]">
      Kontakt aufnehmen
    </Button>
  </div>
);

const Eyebrow = ({ children, light = false }: { children: ReactNode; light?: boolean }) => (
  <p className={`flex items-center justify-center gap-[10px] text-label font-bold uppercase ${light ? "text-white/60" : "text-blue"}`}>
    <span aria-hidden className="h-px w-5 bg-current" />
    {children}
  </p>
);

/* 2 — big 404 in the hero's photo frame */
/** huge outlined "Seite nicht gefunden · 404" running slowly behind the content (variant 20) */
const MarqueeBg = () => (
  <div aria-hidden className="absolute inset-x-0 top-1/2 flex w-max -translate-y-1/2 animate-marquee motion-reduce:animate-none">
    {[0, 1].map((n) => (
      <span key={n} className="pr-16 font-display text-[160px] leading-none font-bold whitespace-nowrap text-transparent uppercase [-webkit-text-stroke:1px_color-mix(in_srgb,var(--color-blue)_30%,transparent)] md:text-[240px]">
        Seite nicht gefunden · 404 · Seite nicht gefunden · 404 ·
      </span>
    ))}
  </div>
);

function V2() {
  return (
    <div className="relative overflow-hidden py-16">
      <MarqueeBg />
      <div className="relative container-site flex flex-col items-center gap-10 text-center">
        <div className="relative px-10 py-6 md:px-16">
          <CornerFrame className="absolute inset-0" />
          <span className="font-display text-[120px] leading-none font-bold text-blue md:text-[200px]">404</span>
        </div>
        {/* eyebrow → title → text: the Blog & News header (PageHeader): 10 apart, intro regular weight */}
        <div className="flex flex-col items-center gap-[10px]">
          <Eyebrow>Seite nicht gefunden</Eyebrow>
          <h3 className="font-display text-h2 font-bold uppercase">
            Diese Seite ist <span className="text-blue">weitergezogen</span>
          </h3>
          <p className="max-w-[760px] text-lead tracking-[-0.03em] text-dark/80 max-xl:text-[16px] max-xl:leading-[24px]">Oder es hat sie nie gegeben. Auf der Startseite finden Sie alles Wichtige.</p>
        </div>
        <Actions />
      </div>
    </div>
  );
}

/* 7 — the paragraph */
function V7() {
  return (
    <div className="mx-auto flex max-w-[760px] flex-col gap-6">
      <p className="font-display text-[80px] leading-none font-bold text-blue md:text-[120px]">§ 404</p>
      <h3 className="font-display text-h3 font-bold uppercase">Nicht vorhandene Seiten</h3>
      <ol className="flex flex-col gap-3 leading-[26px] tracking-[-0.03em] text-dark/80">
        <li><strong className="text-dark">(1)</strong> Eine Seite gilt als nicht vorhanden, wenn sie unter der aufgerufenen Adresse nicht gefunden wird.</li>
        <li><strong className="text-dark">(2)</strong> In diesem Fall ist der Besucher berechtigt, zur Startseite zurückzukehren oder die Kanzlei direkt zu kontaktieren.</li>
        <li><strong className="text-dark">(3)</strong> Gebühren werden nicht erhoben.</li>
      </ol>
      <Actions center={false} />
    </div>
  );
}

/* 20 — huge outlined text running behind */
function V20() {
  return (
    <div className="relative overflow-hidden py-16">
      <MarqueeBg />
      <div className="relative container-site flex flex-col items-center gap-10 text-center">
        {/* eyebrow → title → text: the Blog & News header (PageHeader): 10 apart, intro regular weight */}
        <div className="flex flex-col items-center gap-[10px]">
          <Eyebrow>Fehler 404</Eyebrow>
          <h3 className="font-display text-h2 font-bold uppercase">
            Diese Seite ist <span className="text-blue">weitergezogen</span>
          </h3>
          <p className="max-w-[760px] text-lead tracking-[-0.03em] text-dark/80 max-xl:text-[16px] max-xl:leading-[24px]">Oder es hat sie nie gegeben. Auf der Startseite finden Sie alles Wichtige.</p>
        </div>
        <Actions />
      </div>
    </div>
  );
}

const VARIANTS: { n: number; title: string; note: string; C: () => ReactNode; bleed?: boolean }[] = [
  { n: 2, title: "Велика 404 у рамці + текст, що біжить", note: "404 у кутовій рамці, як фото на першому екрані; текст із варіанта 20 («Diese Seite ist weitergezogen» — сторінка переїхала) і той самий контурний напис на фоні.", C: V2, bleed: true },
  { n: 7, title: "§ 404", note: "Параграф закону з трьох пунктів, останній — «Gebühren werden nicht erhoben» (збір не стягується).", C: V7 },
  { n: 20, title: "Текст, що біжить", note: "Величезний контурний напис «Seite nicht gefunden · 404» повільно біжить на фоні, по центру текст і кнопки.", C: V20, bleed: true },
];

export default function Varianten404() {
  return (
    <PageShell>
      <div className="container-site pt-[110px] pb-(--hg) md:pt-[140px] lg:pt-[190px] 2xl:pt-[210px]">
        <h1 className="font-display text-h2 font-bold uppercase">
          Тест: <span className="text-blue">сторінка 404</span>
        </h1>
        <p className="mt-[10px] max-w-[760px] text-lead text-dark/80 max-xl:text-[16px] max-xl:leading-[24px]">
          Фіналісти: варіанти 2, 7 і 20. Кожен блок — це вміст усієї сторінки (шапка й футер лишаються ті самі). Тексти в макетах німецькою, як на сайті.
        </p>
      </div>
      {VARIANTS.map((v) => (
        <section key={v.title} aria-labelledby={`v${v.n}`} className="flex flex-col gap-(--hg) border-t border-dark/10 py-[calc(var(--vs)*120px)]">
          <header className="container-site flex flex-col gap-1">
            <h2 id={`v${v.n}`} className="text-[18px] leading-[24px] font-extrabold tracking-[-0.05em] text-blue 2xl:text-[20px] 2xl:leading-[26px]">
              Варіант {v.n} — {v.title}
            </h2>
            <p className="text-[14px] leading-5 text-dark/60">{v.note}</p>
          </header>
          {v.bleed ? <v.C /> : <div className="container-site"><v.C /></div>}
        </section>
      ))}
    </PageShell>
  );
}
