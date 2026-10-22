import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import Button from "@/components/Button";
import CornerFrame from "@/components/CornerFrame";
import PageShell from "@/components/PageShell";
import { ROUTES, SERVICES } from "@/lib/routes";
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

/* 1 — the official notice */
function V1() {
  return (
    <div className="flex justify-center">
      <div className={`${CARD} flex w-full max-w-[720px] flex-col gap-6 p-[30px] md:p-10`}>
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-dark/10 pb-5">
          <div className="flex flex-col gap-1">
            <span className="text-label font-bold text-blue uppercase">Dr. Ahlhoff GmbH · Website</span>
            <span className="text-[13px] leading-[18px] text-dark/60">Kaiserdamm 31 · 14057 Berlin</span>
          </div>
          <div className="text-right text-[13px] leading-[18px] text-dark/60">
            Aktenzeichen: <strong className="text-dark">404/NF</strong>
            <br />
            Datum: heute
          </div>
        </div>
        <h3 className="font-display text-h3 font-bold uppercase">Bescheid über die Nichtauffindbarkeit dieser Seite</h3>
        <p className="leading-[26px] tracking-[-0.03em] text-dark/80">
          Nach Prüfung Ihrer Anfrage wird festgestellt, dass die aufgerufene Adresse nicht existiert oder verschoben wurde.
        </p>
        <div className="flex items-center justify-between bg-blue/5 px-5 py-4">
          <span className="font-bold">Festgesetzter Betrag</span>
          <span className="font-display text-h3 font-bold text-blue">0,00 €</span>
        </div>
        <p className="text-[13px] leading-[18px] text-dark/60">
          Rechtsbehelfsbelehrung: Gegen diesen Bescheid hilft ein Klick auf die Startseite. Einspruch ist nicht erforderlich.
        </p>
        <Actions center={false} />
      </div>
    </div>
  );
}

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

/* 3 — calculator */
function V3() {
  const keys = ["7", "8", "9", "÷", "4", "5", "6", "×", "1", "2", "3", "−", "0", ",", "=", "+"];
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2">
      <div className="mx-auto w-full max-w-[320px] bg-dark p-5 shadow-3">
        <div className="mb-4 bg-white/5 px-4 py-3 text-right">
          <div className="text-[13px] leading-[18px] text-white/40">Seite gesucht …</div>
          <div className="font-display text-[64px] leading-none font-bold text-white tabular-nums">404</div>
        </div>
        <div className="grid grid-cols-4 gap-[6px]">
          {keys.map((k) => (
            <span key={k} className={`grid h-12 place-items-center text-lead font-bold ${k === "=" ? "bg-red text-white" : "bg-white/10 text-white/80"}`}>
              {k}
            </span>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-5 max-lg:items-center max-lg:text-center">
        <p className="flex items-center gap-[10px] text-label font-bold text-blue uppercase">
          <span aria-hidden className="h-px w-5 bg-current" />
          Fehler 404
        </p>
        <h3 className="font-display text-h2 font-bold uppercase">
          Diese Rechnung <span className="text-blue">geht nicht auf</span>
        </h3>
        <p className="max-w-[480px] leading-[26px] tracking-[-0.03em] text-dark/80">
          Wir haben nachgerechnet: Die Seite, die Sie suchen, existiert nicht. Unsere Zahlen stimmen trotzdem — versprochen.
        </p>
        <Actions center={false} />
      </div>
    </div>
  );
}

/* 4 — ticker + Leistungen as a way out */
function V4() {
  const words = ["Seite nicht gefunden", "404", "Hier geht es weiter", "404"];
  return (
    <div className="flex flex-col gap-10">
      <div className="overflow-hidden bg-blue py-[15px]">
        <div className="flex w-max animate-marquee motion-reduce:animate-none">
          {[0, 1].map((n) => (
            <ul key={n} aria-hidden={n === 1 || undefined} className="flex shrink-0 items-center gap-10 pr-10">
              {[...words, ...words, ...words].map((w, i) => (
                <li key={i} className="flex items-center gap-10 font-medium whitespace-nowrap text-white">
                  {w}
                  <Image src="/images/ticker/circle.svg" alt="" width={6} height={6} />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <div className="container-site flex flex-col gap-6 text-center">
        <h3 className="font-display text-h2 font-bold uppercase">
          Vielleicht suchen Sie <span className="text-blue">eine unserer Leistungen?</span>
        </h3>
        <ul className="grid gap-[10px] sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <li key={s.href}>
              <Link href={s.href} className={`${CARD} flex h-full items-center justify-between gap-4 p-5 text-left font-extrabold tracking-[-0.05em] transition-colors hover:text-blue`}>
                {s.label}
                <span aria-hidden className="text-blue">→</span>
              </Link>
            </li>
          ))}
        </ul>
        <Actions />
      </div>
    </div>
  );
}

/* 5 — receipt */
function V5() {
  const rows: [string, string][] = [["Gesuchte Seite", "—"], ["Gefundene Inhalte", "0,00"], ["Umsatzsteuer 19 %", "0,00"], ["Verlorene Zeit", "kurz"]];
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2">
      <div className="mx-auto w-full max-w-[360px] bg-white px-8 pt-8 pb-10 shadow-3 [clip-path:polygon(0_0,100%_0,100%_calc(100%-10px),95%_100%,90%_calc(100%-10px),85%_100%,80%_calc(100%-10px),75%_100%,70%_calc(100%-10px),65%_100%,60%_calc(100%-10px),55%_100%,50%_calc(100%-10px),45%_100%,40%_calc(100%-10px),35%_100%,30%_calc(100%-10px),25%_100%,20%_calc(100%-10px),15%_100%,10%_calc(100%-10px),5%_100%,0_calc(100%-10px))]">
        <p className="text-center text-label font-bold uppercase">Dr. Ahlhoff GmbH</p>
        <p className="mb-5 text-center text-[13px] leading-[18px] text-dark/60">Beleg Nr. 404</p>
        <div className="flex flex-col gap-2 border-y border-dashed border-dark/20 py-4 text-[14px] leading-5 tabular-nums">
          {rows.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4">
              <span>{k}</span>
              <span>{v}</span>
            </div>
          ))}
        </div>
        <div className="flex justify-between py-4 font-bold">
          <span>Summe</span>
          <span className="font-display text-h3 text-blue">404</span>
        </div>
        <p className="text-center text-[13px] leading-[18px] text-dark/60">Bitte bewahren Sie diesen Beleg nicht auf.</p>
      </div>
      <div className="flex flex-col gap-5 max-lg:items-center max-lg:text-center">
        <h3 className="font-display text-h2 font-bold uppercase">
          Kein Beleg <span className="text-blue">für diese Seite</span>
        </h3>
        <p className="max-w-[480px] leading-[26px] tracking-[-0.03em] text-dark/80">
          Wir buchen nur, was es wirklich gibt. Diese Seite gehört leider nicht dazu.
        </p>
        <Actions center={false} />
      </div>
    </div>
  );
}

/* 6 — empty file folder */
function V6() {
  return (
    <div className="flex flex-col items-center gap-8 text-center">
      <div className="flex items-end gap-3" aria-hidden>
        {["2024", "2025", "404", "2026"].map((y) => (
          <div key={y} className={`flex h-[220px] w-[64px] flex-col items-center justify-between py-4 shadow-3 ${y === "404" ? "-translate-y-6 bg-red" : "bg-blue"}`}>
            <span className="size-5 rounded-full border-2 border-white/60" />
            <span className="font-display text-[22px] font-bold text-white [writing-mode:vertical-rl]">{y}</span>
            <span className="h-10 w-8 bg-white/90" />
          </div>
        ))}
      </div>
      <h3 className="font-display text-h2 font-bold uppercase">
        Dieser Ordner <span className="text-blue">ist leer</span>
      </h3>
      <p className="max-w-[560px] leading-[26px] tracking-[-0.03em] text-dark/80">
        Wir haben in allen Ordnern nachgesehen — Jahr für Jahr. Die gesuchte Seite war in keinem abgelegt.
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

/* 8 — three steps out (homepage Process) */
function V8() {
  const steps = [
    { title: "Zur Startseite", text: "Alles Wichtige auf einen Blick.", href: ROUTES.home },
    { title: "Leistungen ansehen", text: "Sechs Kernbereiche für Unternehmen und Privatpersonen.", href: ROUTES.leistungen },
    { title: "Kontakt aufnehmen", text: "Wir melden uns innerhalb von 24 Stunden.", href: ROUTES.kontakt },
  ];
  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col items-center gap-[10px] text-center">
        <Eyebrow>Fehler 404</Eyebrow>
        <h3 className="font-display text-h2 font-bold uppercase">
          Kein Problem — <span className="text-blue">so geht es weiter</span>
        </h3>
      </div>
      <ol className="grid gap-[10px] lg:grid-cols-3">
        {steps.map((s, i) => (
          <li key={s.title}>
            <Link href={s.href} className={`${CARD} group flex h-full items-center gap-5 p-[30px] transition-colors hover:text-blue`}>
              <span className="flex size-16 shrink-0 items-center justify-center rounded-full border border-blue/40 text-[28px] leading-8 font-bold text-blue">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="flex flex-col gap-1">
                <span className="text-[18px] leading-[24px] font-extrabold tracking-[-0.05em] 2xl:text-[20px] 2xl:leading-[26px]">{s.title}</span>
                <span className="leading-[26px] tracking-[-0.03em] text-dark/60">{s.text}</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* 9 — undeliverable envelope with a stamp */
function V9() {
  return (
    <div className="flex flex-col items-center gap-8 text-center">
      <div className={`${CARD} relative w-full max-w-[560px] p-[30px] text-left md:p-10`}>
        <div className="flex justify-between gap-4">
          <span className="text-[13px] leading-[18px] text-dark/60">
            Absender: Ihr Browser
          </span>
          <span className="grid h-16 w-14 place-items-center border-2 border-dashed border-blue/40 font-display text-[22px] font-bold text-blue">404</span>
        </div>
        <div className="mt-10 ml-auto w-fit text-[14px] leading-5">
          <strong>An: die gesuchte Seite</strong>
          <br />
          Unbekannte Adresse
          <br />
          www.ahlhoff.de/???
        </div>
        <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-12 border-4 border-red px-5 py-2 font-display text-[40px] leading-none font-bold text-red uppercase opacity-80">
          Unzustellbar
        </span>
      </div>
      <h3 className="font-display text-h2 font-bold uppercase">
        Empfänger <span className="text-blue">unbekannt</span>
      </h3>
      <p className="max-w-[560px] leading-[26px] tracking-[-0.03em] text-dark/80">
        Unter dieser Adresse ist leider niemand zu Hause. Die richtige Anschrift finden Sie auf der Startseite.
      </p>
      <Actions />
    </div>
  );
}

/* 10 — dark surface, outlined 404, popular pages */
function V10() {
  const links = [
    { label: "Startseite", href: ROUTES.home },
    { label: "Über uns", href: ROUTES.ueberUns },
    { label: "Blog", href: ROUTES.blog },
    { label: "Kontakt", href: ROUTES.kontakt },
  ];
  return (
    <div className="bg-dark py-(--hg) text-white">
      <div className="container-site grid items-center gap-10 lg:grid-cols-2">
        <span className="font-display text-[140px] leading-none font-bold text-transparent [-webkit-text-stroke:2px_var(--color-blue-light-new)] max-lg:text-center md:text-[240px]">404</span>
        <div className="flex flex-col gap-5 max-lg:items-center max-lg:text-center">
          <p className="flex items-center gap-[10px] text-label font-bold text-white/60 uppercase">
            <span aria-hidden className="h-px w-5 bg-current" />
            Seite nicht gefunden
          </p>
          <h3 className="font-display text-h2 font-bold uppercase">
            Hier ist <span className="text-blue-light-new">nichts zu holen</span>
          </h3>
          <p className="max-w-[480px] leading-[26px] tracking-[-0.03em] text-white/70">Nicht einmal eine Steuererstattung. Diese Seiten gibt es dafür wirklich:</p>
          <ul className="flex flex-wrap gap-x-[30px] gap-y-2">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="font-bold transition-colors hover:text-blue-light-new">
                  {l.label} →
                </Link>
              </li>
            ))}
          </ul>
          <a href="tel:+49303069850" className="text-white/70 transition-colors hover:text-blue-light-new">
            Oder rufen Sie uns an: <strong className="text-white">(030) 306985-0</strong>
          </a>
        </div>
      </div>
    </div>
  );
}

const VARIANTS: { title: string; note: string; C: () => ReactNode; bleed?: boolean }[] = [
  { title: "Офіційний документ", note: "Офіційний «Bescheid über die Nichtauffindbarkeit»: номер справи 404, «встановлена сума» 0,00 € і жартівлива інструкція з оскарження.", C: V1 },
  { title: "Велика 404 у рамці", note: "404 у кутовій рамці, як фото на першому екрані: «Leider nicht absetzbar» — сторінку не можна списати з податків.", C: V2 },
  { title: "Калькулятор", note: "Калькулятор показує 404: «Diese Rechnung geht nicht auf» — розрахунок не сходиться.", C: V3 },
  { title: "Тікер + послуги", note: "Синя бігуча стрічка «Seite nicht gefunden», під нею 6 послуг як вихід зі сторінки.", C: V4, bleed: true },
  { title: "Касовий чек", note: "Чек із зубчастим краєм, «Summe 404»: «Kein Beleg für diese Seite» — для цієї сторінки немає чека.", C: V5 },
  { title: "Порожня папка", note: "Папки з документами за роками, червона «404» порожня: «Dieser Ordner ist leer».", C: V6 },
  { title: "§ 404", note: "Параграф закону з трьох пунктів, останній — «Gebühren werden nicht erhoben» (збір не стягується).", C: V7 },
  { title: "Три шляхи далі", note: "Як кроки на головній: Startseite, Leistungen, Kontakt — три картки-посилання.", C: V8 },
  { title: "Не доставлено", note: "Конверт із червоним штампом «Unzustellbar»: «Empfänger unbekannt» — адресата не знайдено.", C: V9 },
  { title: "Темний фон з контурною 404", note: "Темний фон, як у «Über uns», 404 контуром, посилання на основні сторінки й телефон.", C: V10, bleed: true },
];

export default function Varianten404() {
  return (
    <PageShell>
      <div className="container-site pt-[110px] pb-(--hg) md:pt-[140px] lg:pt-[190px] 2xl:pt-[210px]">
        <h1 className="font-display text-h2 font-bold uppercase">
          Тест: <span className="text-blue">сторінка 404</span>
        </h1>
        <p className="mt-[10px] max-w-[760px] text-lead text-dark/80 max-xl:text-[16px] max-xl:leading-[24px]">
          10 ідей для сторінки помилки. Кожен блок — це вміст усієї сторінки (шапка й футер лишаються ті самі). Тексти в макетах німецькою, як на сайті.
        </p>
      </div>
      {VARIANTS.map((v, i) => (
        <section key={v.title} aria-labelledby={`v${i + 1}`} className="flex flex-col gap-(--hg) border-t border-dark/10 py-[calc(var(--vs)*120px)]">
          <header className="container-site flex flex-col gap-1">
            <h2 id={`v${i + 1}`} className="text-[18px] leading-[24px] font-extrabold tracking-[-0.05em] text-blue 2xl:text-[20px] 2xl:leading-[26px]">
              Варіант {i + 1} — {v.title}
            </h2>
            <p className="text-[14px] leading-5 text-dark/60">{v.note}</p>
          </header>
          {v.bleed ? <v.C /> : <div className="container-site"><v.C /></div>}
        </section>
      ))}
    </PageShell>
  );
}
