import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import SectionHeading from "@/components/SectionHeading";
import { CARD } from "@/lib/styles";

/* TEST PAGE (not linked, noindex): "Unsere Mandanten" (who we work for) for Über uns — 8 layouts, each with its place. Delete when done. */
export const metadata: Metadata = { title: "Test – Mandanten", robots: { index: false, follow: false } };

/* sectors from the current site (ahlhoff.de): Immobilien, Dienstleistung, Handel, Handwerk, freie Berufe, Privatpersonen — texts are drafts */
const GROUPS = [
  { title: "Immobilienunternehmen", text: "Bestandshalter, Projektentwickler und Hausverwaltungen — von der Grundsteuer bis zur Holdingstruktur." },
  { title: "Dienstleister", text: "Agenturen, Beratungen und Dienstleistungsunternehmen mit laufender Buchhaltung und Lohn." },
  { title: "Handel", text: "Groß- und Einzelhandel, E-Commerce — Warenwirtschaft, Umsatzsteuer und Jahresabschluss." },
  { title: "Handwerk", text: "Betriebe mit Mitarbeitern, Fahrzeugen und Investitionen — und der Frage nach der Nachfolge." },
  { title: "Freie Berufe", text: "Ärzte, Architekten, Ingenieure und Berater — Einzelpraxis, Partnerschaft oder GmbH." },
  { title: "Privatpersonen", text: "Einkommensteuer, Vermietung, Erbschaft und Schenkung — persönlich und vorausschauend." },
];
const NUM = (i: number) => String(i + 1).padStart(2, "0");

const Heading = ({ id, align = "center" as "center" | "lg-left", intro = true }: { id: string; align?: "center" | "lg-left"; intro?: boolean }) => (
  <SectionHeading
    id={id}
    eyebrow="Unsere Mandanten"
    align={align}
    title={
      <>
        Für wen wir <span className="text-blue">arbeiten</span>
      </>
    }
    intro={intro ? "Überwiegend mittelständische Unternehmen — und seit Jahren auch Freiberufler und Privatpersonen." : undefined}
    introWidth="max-w-[520px] xl:max-w-[600px]"
  />
);

const VARIANTS: { title: string; where: string; note: string; node: ReactNode }[] = [
  {
    title: "Шість карток сіткою 3 × 2",
    where: "Після «Wofür wir stehen», перед командою.",
    note: "Ті самі картки, що в «Wofür wir stehen» (номер + заголовок + текст) — найпослідовніше, але дві сітки карток поспіль.",
    node: (
      <div className="flex flex-col gap-(--hg)">
        <Heading id="m1" />
        <ul className="grid gap-[10px] md:grid-cols-2 xl:grid-cols-3">
          {GROUPS.map((g, i) => (
            <li key={g.title} className={`${CARD} flex flex-col gap-5 p-[30px]`}>
              <span className="text-[50px] leading-[50px] font-bold tracking-[-0.05em] text-blue">{NUM(i)}</span>
              <div className="flex flex-col gap-[10px]">
                <h3 className="text-[18px] leading-[24px] font-extrabold tracking-[-0.05em] 2xl:text-[20px] 2xl:leading-[26px]">{g.title}</h3>
                <p className="leading-[26px] tracking-[-0.03em] text-dark/60">{g.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    title: "Теги в одну смугу",
    where: "Під зверненням Karsten Ahlhoff, як продовження «Unsere Mandanten sind …».",
    note: "Найкомпактніше: заголовок зліва, праворуч теги-галузі (як фільтр блогу). Без описів.",
    node: (
      <div className="flex flex-col items-start gap-5 border border-blue/20 bg-blue/5 p-[29px] backdrop-blur-glass lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-1">
          <p className="text-label font-bold text-blue uppercase">Unsere Mandanten</p>
          <p className="font-display text-h3 font-bold uppercase">Für wen wir arbeiten</p>
        </div>
        <ul className="flex flex-wrap gap-[6px] lg:justify-end">
          {GROUPS.map((g) => (
            <li key={g.title} className="border border-blue/20 bg-white px-[14px] py-[7px] text-[14px] leading-5 font-bold text-blue">
              {g.title}
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    title: "Текст зліва, список справа",
    where: "Після «Wofür wir stehen».",
    note: "Заголовок і вступ зліва (як «Ein persönliches Wort»), праворуч список галузей з тонкими лініями — спокійно, як у юридичних сайтах.",
    node: (
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] xl:gap-[60px]">
        <Heading id="m2" align="lg-left" />
        <ul className="flex flex-col">
          {GROUPS.map((g) => (
            <li key={g.title} className="grid gap-1 border-t border-dark/10 py-5 last:border-b md:grid-cols-[220px_minmax(0,1fr)] md:gap-5">
              <span className="text-[18px] leading-[24px] font-extrabold tracking-[-0.05em]">{g.title}</span>
              <span className="leading-[26px] tracking-[-0.03em] text-dark/60">{g.text}</span>
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    title: "Синя смуга з галузями",
    where: "Одразу після першого екрана, перед зверненням.",
    note: "Як синя смуга фактів першого екрана, але з шістьма галузями — відповідає «чи це для мене» вже на першому скролі.",
    node: (
      <div className="flex flex-col gap-5">
        <p className="text-label font-bold text-blue uppercase">— Unsere Mandanten</p>
        <ul className="grid bg-blue-light-new/90 text-white shadow-3 backdrop-blur-glass md:grid-cols-3 xl:grid-cols-6">
          {GROUPS.map((g) => (
            <li key={g.title} className="flex items-center justify-center border-white/20 px-5 py-[26px] text-center text-[18px] leading-[24px] md:border-r md:[&:nth-child(3n)]:border-r-0 xl:[&:nth-child(3n)]:border-r xl:last:border-r-0">
              {g.title}
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    title: "Картки з фото",
    where: "Після «Wofür wir stehen».",
    note: "Кожна галузь з фото (з уже ліцензованих фото блогу) — найживіше, але потребує 6 фото.",
    node: (
      <div className="flex flex-col gap-(--hg)">
        <Heading id="m3" />
        <ul className="grid gap-[10px] md:grid-cols-2 xl:grid-cols-3">
          {GROUPS.map((g, i) => (
            <li key={g.title} className={`${CARD} flex flex-col`}>
              <span className="relative block aspect-[16/9] overflow-hidden">
                <Image
                  src={["/images/blog/grundsteuer-bescheid-pruefen.jpg", "/images/blog/e-rechnung-pflicht-was-unternehmen-jetzt-tun-sollten.jpg", "/images/blog/jahresabschluss-fristen-unterlagen-detail.jpg", "/images/blog/handwerker-haushaltshilfe-steuern-sparen.jpg", "/images/blog/freiberufler-gmbh-oder-einzelpraxis.jpg", "/images/blog/erbschaft-schenkung-freibetraege-nutzen.jpg"][i]}
                  alt=""
                  fill
                  sizes="460px"
                  className="object-cover"
                />
              </span>
              <span className="flex flex-col gap-[10px] p-[30px]">
                <h3 className="text-[18px] leading-[24px] font-extrabold tracking-[-0.05em] 2xl:text-[20px] 2xl:leading-[26px]">{g.title}</h3>
                <span className="leading-[26px] tracking-[-0.03em] text-dark/60">{g.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    title: "Великий текст із виділеннями",
    where: "Між зверненням і темним блоком історії.",
    note: "Одне речення великим шрифтом заголовків, галузі в ньому сині — як маніфест, без карток.",
    node: (
      <div className="mx-auto flex max-w-[1100px] flex-col items-center gap-5 text-center">
        <p className="text-label font-bold text-blue uppercase">— Unsere Mandanten</p>
        <p className="font-display text-[36px] leading-[40px] font-bold tracking-[-0.03em] uppercase md:text-[48px] md:leading-[52px]">
          Wir beraten <span className="text-blue">Immobilienunternehmen</span>, <span className="text-blue">Dienstleister</span>, den{" "}
          <span className="text-blue">Handel</span> und das <span className="text-blue">Handwerk</span> — und seit Jahren auch{" "}
          <span className="text-blue">Freiberufler</span> und <span className="text-blue">Privatpersonen</span>.
        </p>
      </div>
    ),
  },
  {
    title: "Темна смуга з номерами",
    where: "Всередині темного блоку, між історією і цифрами «Zahlen».",
    note: "Темний фон блоку історії: шість колонок «01 Immobilien …» — галузі стають частиною розповіді про фірму.",
    node: (
      <div className="flex flex-col gap-(--hg) bg-dark p-[30px] text-white md:p-10 xl:p-[60px]">
        <p className="text-center font-display text-h3-lg font-bold uppercase">
          <span className="text-blue-light-new">Unsere</span> Mandanten
        </p>
        <ul className="grid gap-[10px] md:grid-cols-3 xl:grid-cols-6">
          {GROUPS.map((g, i) => (
            <li key={g.title} className="flex flex-col gap-2 border-t border-blue-light-new/40 pt-4">
              <span className="text-[30px] leading-[30px] font-bold tracking-[-0.05em] text-blue-light-new">{NUM(i)}</span>
              <span className="font-extrabold tracking-[-0.05em]">{g.title}</span>
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    title: "Акордеон",
    where: "Після «Wofür wir stehen».",
    note: "Список галузей як FAQ на головній: назва видно одразу, опис розгортається. Компактно навіть з довгими текстами.",
    node: (
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] xl:gap-[60px]">
        <Heading id="m4" align="lg-left" />
        <div className="flex flex-col gap-[10px]">
          {GROUPS.map((g, i) => (
            <details key={g.title} name="mandanten" open={i === 0} className={`${CARD} group`}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 p-[30px] [&::-webkit-details-marker]:hidden">
                <span className="text-[18px] leading-[24px] font-extrabold tracking-[-0.05em] 2xl:text-[20px] 2xl:leading-[26px]">{g.title}</span>
                <span aria-hidden className="grid size-10 place-items-center rounded-full bg-blue text-white transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="px-[30px] pb-[30px] leading-[26px] tracking-[-0.03em] text-dark/60">{g.text}</p>
            </details>
          ))}
        </div>
      </div>
    ),
  },
];

export default function MandantenTestPage() {
  return (
    <main className="subpage flex flex-col">
      <div className="container-site flex flex-col gap-[10px] pt-[110px] pb-(--hg) md:pt-[140px] lg:pt-[190px] 2xl:pt-[210px]">
        <h1 className="font-display text-h2 font-bold uppercase">
          Тест: <span className="text-blue">«Unsere Mandanten»</span>
        </h1>
        <p className="max-w-[860px] text-lead text-dark/80 max-xl:text-[16px] max-xl:leading-[24px]">
          8 варіантів блоку «для кого ми працюємо» на Über uns. Галузі — зі старого сайту (Immobilien, Dienstleistung, Handel, Handwerk, freie Berufe,
          Privatpersonen); тексти-описи — чернетки. Над кожним варіантом — де він стоятиме на сторінці.
        </p>
      </div>
      {VARIANTS.map((v, i) => (
        <section key={v.title} aria-label={v.title} className="flex flex-col gap-(--hg) border-t-4 border-blue py-(--hg)">
          <header className="container-site flex flex-col gap-1">
            <h2 className="text-[18px] leading-[24px] font-extrabold tracking-[-0.05em] text-blue 2xl:text-[20px] 2xl:leading-[26px]">
              M{i + 1} — {v.title}
            </h2>
            <p className="text-[14px] leading-5 text-dark">
              <b>Де:</b> {v.where}
            </p>
            <p className="text-[14px] leading-5 text-dark/60">{v.note}</p>
          </header>
          <div className="container-site">{v.node}</div>
        </section>
      ))}
    </main>
  );
}
