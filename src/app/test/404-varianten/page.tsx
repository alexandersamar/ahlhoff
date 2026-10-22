import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import Button from "@/components/Button";
import ArticleCard from "@/components/ArticleCard";
import CornerFrame from "@/components/CornerFrame";
import PageShell from "@/components/PageShell";
import { ARTICLES } from "@/lib/blog";
import { ROUTES } from "@/lib/routes";
import { CARD } from "@/lib/styles";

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
function V2() {
  return (
    <div className="flex flex-col items-center gap-6 text-center">
      <div className="relative px-10 py-6 md:px-16">
        <CornerFrame className="absolute inset-0" />
        <span className="font-display text-[120px] leading-none font-bold text-blue md:text-[200px]">404</span>
      </div>
      <Eyebrow>Seite nicht gefunden</Eyebrow>
      <h3 className="font-display text-h2 font-bold uppercase">
        Leider <span className="text-blue">nicht absetzbar</span>
      </h3>
      <p className="max-w-[560px] text-lead font-light tracking-[-0.03em] text-dark/80 max-xl:text-[16px] max-xl:leading-[24px]">
        Diese Seite gibt es nicht — und anders als Ihre Arbeitsmittel lässt sie sich auch nicht von der Steuer absetzen.
      </p>
      <Actions />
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

/* 11 — calendar sheet: deadline missed */
function V11() {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2">
      <div className="mx-auto w-full max-w-[300px] bg-white text-center shadow-3">
        <div className="bg-red py-3 text-label font-bold text-white uppercase shadow-button-inset">Frist</div>
        <div className="relative py-8">
          <span className="font-display text-[120px] leading-none font-bold text-dark">404</span>
          <span aria-hidden className="absolute top-1/2 left-1/2 h-[150px] w-[230px] -translate-x-1/2 -translate-y-1/2 -rotate-6 rounded-[50%] border-4 border-red/80" />
        </div>
        <div className="border-t border-dark/10 py-3 text-[13px] leading-[18px] text-dark/60">Tag im Jahr, den es nicht gibt</div>
      </div>
      <div className="flex flex-col gap-5 max-lg:items-center max-lg:text-center">
        <h3 className="font-display text-h2 font-bold uppercase">
          Frist verpasst? <span className="text-blue">Nur die Seite.</span>
        </h3>
        <p className="max-w-[480px] leading-[26px] tracking-[-0.03em] text-dark/80">
          Ihre Fristen behalten wir im Blick — diese Seite leider nicht. Sie existiert nicht oder wurde verschoben.
        </p>
        <Actions center={false} />
      </div>
    </div>
  );
}

/* 12 — balance sheet (T-account) */
function V12() {
  return (
    <div className="flex flex-col items-center gap-8 text-center">
      <div className={`${CARD} w-full max-w-[640px] p-[30px] text-left`}>
        <p className="mb-4 text-center font-display text-h3 font-bold uppercase">Bilanz dieser Seite</p>
        <div className="grid grid-cols-2 border-t-2 border-dark text-[14px] leading-5 tabular-nums">
          <div className="flex flex-col gap-2 border-r-2 border-dark py-3 pr-4">
            <span className="text-label font-bold text-blue uppercase">Aktiva</span>
            <span className="flex justify-between"><span>Inhalt</span><span>0,00</span></span>
            <span className="flex justify-between"><span>Bilder</span><span>0,00</span></span>
          </div>
          <div className="flex flex-col gap-2 py-3 pl-4">
            <span className="text-label font-bold text-blue uppercase">Passiva</span>
            <span className="flex justify-between"><span>Suchaufwand</span><span>404,00</span></span>
            <span className="flex justify-between"><span>Geduld</span><span>−404,00</span></span>
          </div>
        </div>
        <div className="flex justify-between border-t border-dark/20 pt-3 font-bold">
          <span>Bilanzsumme</span>
          <span className="text-blue">0,00 €</span>
        </div>
      </div>
      <h3 className="font-display text-h2 font-bold uppercase">
        Ausgeglichen — <span className="text-blue">aber leer</span>
      </h3>
      <p className="max-w-[560px] leading-[26px] tracking-[-0.03em] text-dark/80">Die Bilanz dieser Seite geht auf Null. Inhalte gibt es hier keine.</p>
      <Actions />
    </div>
  );
}

/* 13 — the latest articles as the way out */
function V13() {
  const latest = [...ARTICLES].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  return (
    <div className="flex flex-col gap-(--hg)">
      <div className="flex flex-col items-center gap-[10px] text-center">
        <Eyebrow>Fehler 404</Eyebrow>
        <h3 className="font-display text-h2 font-bold uppercase">
          Diese Seite fehlt — <span className="text-blue">dafür gibt es Neues</span>
        </h3>
      </div>
      <ul className="grid gap-[10px] md:grid-cols-2 xl:grid-cols-3">
        {latest.map((a) => (
          <li key={a.slug} className="max-xl:last:hidden">
            <ArticleCard article={a} headingLevel="h3" />
          </li>
        ))}
      </ul>
      <Actions />
    </div>
  );
}

/* 14 — "4 ◯ 4": the zero is a step bubble with the logo mark */
function V14() {
  return (
    <div className="flex flex-col items-center gap-6 text-center">
      <div className="flex items-center gap-4 font-display text-[120px] leading-none font-bold text-blue md:text-[200px]">
        <span>4</span>
        <span className="grid size-[110px] place-items-center rounded-full border border-blue/40 bg-linear-to-b from-white to-white/60 shadow-3 md:size-[170px]">
          <span className="grid size-[56px] place-items-center overflow-clip border-2 border-white bg-blue md:size-[80px]">
            <Image src="/images/header/logo-mark.svg" alt="" width={66} height={66} className="size-[52px] md:size-[76px]" />
          </span>
        </span>
        <span>4</span>
      </div>
      <h3 className="font-display text-h2 font-bold uppercase">
        Hier fehlt <span className="text-blue">etwas</span>
      </h3>
      <p className="max-w-[560px] text-lead font-light tracking-[-0.03em] text-dark/80 max-xl:text-[16px] max-xl:leading-[24px]">
        Die gesuchte Seite gibt es nicht. Wir zeigen Ihnen gern, was es stattdessen gibt.
      </p>
      <Actions />
    </div>
  );
}

/* 15 — personal: the advisor offers help */
function V15() {
  return (
    <div className="flex flex-col items-center gap-8 text-center">
      <div className={`${CARD} flex w-full max-w-[720px] flex-col items-center gap-6 p-[30px] sm:flex-row sm:text-left md:p-10`}>
        <span className="relative size-[100px] shrink-0 overflow-hidden rounded-full">
          <span className="absolute" style={{ width: "373.051%", height: "278.513%", left: "-131.416%", top: "-30.656%" }}>
            <Image src="/images/team/karsten-ahlhoff.jpg" alt="Karsten Ahlhoff" fill sizes="380px" />
          </span>
          <span aria-hidden className="absolute inset-0 rounded-full border border-blue-light-new" />
        </span>
        <div className="flex flex-col gap-4">
          <p className="text-[18px] leading-[28px] font-light italic xl:text-[20px]">
            „Diese Seite gibt es leider nicht. Aber erzählen Sie mir, was Sie suchen — ich helfe Ihnen gern persönlich weiter.“
          </p>
          <span className="flex flex-col gap-1">
            <span className="text-[18px] leading-[26px] font-bold">Karsten Ahlhoff</span>
            <span className="text-[13px] leading-[18px] text-dark/60">Geschäftsführer &amp; Steuerberater</span>
          </span>
        </div>
      </div>
      <Actions />
    </div>
  );
}

/* 16 — the wrong address crossed out and corrected */
function V16() {
  return (
    <div className="flex flex-col items-center gap-8 text-center">
      <div className="flex flex-col items-center gap-2">
        <span className="relative text-[22px] leading-[30px] text-dark/60 md:text-[32px] md:leading-[40px]">
          www.ahlhoff.de/<span className="text-red">diese-seite</span>
          <span aria-hidden className="absolute top-1/2 right-0 left-0 h-[3px] -rotate-2 bg-red" />
        </span>
        <span className="-rotate-2 font-display text-[40px] leading-none font-bold text-blue md:text-[56px]">www.ahlhoff.de ✓</span>
      </div>
      <h3 className="font-display text-h2 font-bold uppercase">
        Kleine Korrektur <span className="text-blue">gefällig?</span>
      </h3>
      <p className="max-w-[560px] leading-[26px] tracking-[-0.03em] text-dark/80">
        Fehler finden gehört zu unserem Beruf. Diese Adresse stimmt nicht — die Startseite schon.
      </p>
      <Actions />
    </div>
  );
}

/* 17 — audit report checklist */
function V17() {
  const checks: [boolean, string][] = [[true, "Adresse geprüft"], [true, "Archiv durchsucht"], [true, "Alle Ordner geöffnet"], [false, "Seite gefunden"]];
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2">
      <div className={`${CARD} mx-auto flex w-full max-w-[460px] flex-col gap-4 p-[30px]`}>
        <p className="text-label font-bold text-blue uppercase">Prüfbericht Nr. 404</p>
        <ul className="flex flex-col gap-3">
          {checks.map(([ok, label]) => (
            <li key={label} className="flex items-center gap-4 border-b border-dark/10 pb-3 last:border-b-0 last:pb-0">
              <span className={`grid size-8 shrink-0 place-items-center rounded-full font-bold text-white ${ok ? "bg-blue" : "bg-red"}`}>{ok ? "✓" : "✕"}</span>
              <span className={ok ? "" : "font-bold text-red"}>{label}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col gap-5 max-lg:items-center max-lg:text-center">
        <h3 className="font-display text-h2 font-bold uppercase">
          Gründlich geprüft — <span className="text-blue">nichts gefunden</span>
        </h3>
        <p className="max-w-[480px] leading-[26px] tracking-[-0.03em] text-dark/80">
          Wir arbeiten sorgfältig. Deshalb sind wir sicher: Diese Seite existiert nicht.
        </p>
        <Actions center={false} />
      </div>
    </div>
  );
}

/* 18 — magnifier over the 404 */
function V18() {
  return (
    <div className="flex flex-col items-center gap-6 text-center">
      <div className="relative">
        <span className="font-display text-[120px] leading-none font-bold text-dark/10 md:text-[200px]">404</span>
        <span aria-hidden className="absolute top-1/2 left-1/2 grid size-[110px] -translate-x-1/2 -translate-y-[60%] place-items-center rounded-full border-[6px] border-blue bg-white/60 backdrop-blur-glass md:size-[150px]">
          <span className="font-display text-[48px] font-bold text-blue md:text-[64px]">?</span>
          <span className="absolute -right-[38px] -bottom-[30px] h-[14px] w-[60px] rotate-45 rounded-pill bg-blue" />
        </span>
      </div>
      <h3 className="font-display text-h2 font-bold uppercase">
        Wir haben <span className="text-blue">genau hingesehen</span>
      </h3>
      <p className="max-w-[560px] leading-[26px] tracking-[-0.03em] text-dark/80">Selbst unter der Lupe: Diese Seite gibt es nicht.</p>
      <Actions />
    </div>
  );
}

/* 19 — blue panel (contact form box) + white card with links */
function V19() {
  const links = [
    { label: "Startseite", href: ROUTES.home },
    { label: "Leistungen", href: ROUTES.leistungen },
    { label: "Über uns", href: ROUTES.ueberUns },
    { label: "Blog", href: ROUTES.blog },
    { label: "Kontakt", href: ROUTES.kontakt },
  ];
  return (
    <div className="grid lg:grid-cols-2">
      <div className="flex flex-col justify-center gap-4 bg-blue p-10 text-white shadow-button-inset xl:p-[60px]">
        <span className="font-display text-[120px] leading-none font-bold">404</span>
        <p className="font-display text-h3 font-bold uppercase">Seite nicht gefunden</p>
        <p className="leading-[26px] tracking-[-0.03em] text-white/70">Die Adresse ist falsch oder die Seite wurde verschoben.</p>
      </div>
      <div className={`${CARD} flex flex-col gap-4 p-10 xl:p-[60px]`}>
        <p className="text-label font-bold text-blue uppercase">Hier geht es weiter</p>
        <ul className="flex flex-col">
          {links.map((l) => (
            <li key={l.href} className="border-b border-dark/10 last:border-b-0">
              <Link href={l.href} className="flex items-center justify-between py-4 text-[18px] leading-[24px] font-extrabold tracking-[-0.05em] transition-colors hover:text-blue">
                {l.label}
                <span aria-hidden className="text-blue">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* 20 — huge outlined text running behind */
function V20() {
  return (
    <div className="relative overflow-hidden py-16">
      <div aria-hidden className="absolute inset-x-0 top-1/2 flex w-max -translate-y-1/2 animate-marquee motion-reduce:animate-none">
        {[0, 1].map((n) => (
          <span key={n} className="pr-16 font-display text-[160px] leading-none font-bold whitespace-nowrap text-transparent uppercase [-webkit-text-stroke:1px_color-mix(in_srgb,var(--color-blue)_30%,transparent)] md:text-[240px]">
            Seite nicht gefunden · 404 · Seite nicht gefunden · 404 ·
          </span>
        ))}
      </div>
      <div className="relative container-site flex flex-col items-center gap-6 text-center">
        <Eyebrow>Fehler 404</Eyebrow>
        <h3 className="font-display text-h2 font-bold uppercase">
          Diese Seite ist <span className="text-blue">weitergezogen</span>
        </h3>
        <p className="max-w-[560px] leading-[26px] tracking-[-0.03em] text-dark/80">Oder es hat sie nie gegeben. Auf der Startseite finden Sie alles Wichtige.</p>
        <Actions />
      </div>
    </div>
  );
}

const VARIANTS: { n: number; title: string; note: string; C: () => ReactNode; bleed?: boolean }[] = [
  { n: 2, title: "Велика 404 у рамці", note: "404 у кутовій рамці, як фото на першому екрані: «Leider nicht absetzbar» — сторінку не можна списати з податків.", C: V2 },
  { n: 7, title: "§ 404", note: "Параграф закону з трьох пунктів, останній — «Gebühren werden nicht erhoben» (збір не стягується).", C: V7 },
  { n: 11, title: "Аркуш календаря", note: "Сторінка календаря «Frist» з обведеною 404: «Frist verpasst? Nur die Seite.» — пропущено не строк, а лише сторінку.", C: V11 },
  { n: 12, title: "Баланс", note: "Бухгалтерський баланс сторінки (Aktiva / Passiva), сума 0,00 €: «Ausgeglichen — aber leer».", C: V12 },
  { n: 13, title: "Останні статті", note: "Замість сторінки — три найновіші статті блогу як вихід: «Diese Seite fehlt — dafür gibt es Neues».", C: V13 },
  { n: 14, title: "4 ◯ 4", note: "Нуль — це кружечок, як у кроках на головній, з логотипом усередині: «Hier fehlt etwas».", C: V14 },
  { n: 15, title: "Особисто від консультанта", note: "Фото Karsten Ahlhoff і цитата: «я особисто допоможу знайти, що ви шукаєте».", C: V15 },
  { n: 16, title: "Виправлення адреси", note: "Неправильна адреса перекреслена червоним, під нею правильна: «Kleine Korrektur gefällig?» — помилки шукати — наша робота.", C: V16 },
  { n: 17, title: "Протокол перевірки", note: "Чекліст «Prüfbericht Nr. 404»: адресу перевірено ✓, архів ✓, папки ✓, сторінку знайдено ✕.", C: V17 },
  { n: 18, title: "Лупа", note: "Лупа зі знаком питання над блідою 404: «Wir haben genau hingesehen» — роздивилися уважно.", C: V18 },
  { n: 19, title: "Синя панель + посилання", note: "Ліворуч синя панель з 404 (як блок форми на головній), праворуч картка з п’ятьма посиланнями.", C: V19 },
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
          Обрані варіанти 2 і 7 та 10 нових (11–20). Кожен блок — це вміст усієї сторінки (шапка й футер лишаються ті самі). Тексти в макетах німецькою, як на сайті.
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
