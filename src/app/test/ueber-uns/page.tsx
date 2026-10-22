import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { MILESTONES } from "@/components/About";
import CornerFrame from "@/components/CornerFrame";
import InfoBar from "@/components/InfoBar";
import { CARD } from "@/lib/styles";

/* TEST PAGE (not linked, noindex): Über uns proposals — 10 stacked timelines (point 1), 10 office galleries (5A),
   verified facts (5B). Delete when done. */
export const metadata: Metadata = { title: "Test – Über uns", robots: { index: false, follow: false } };

const M = MILESTONES;
const pad = (n: number) => String(n).padStart(2, "0");

/* the About block's glass card + stroke (About.tsx) */
const GLASS =
  "border bg-blue-light-new/5 bg-origin-border backdrop-blur-glass [border-image:linear-gradient(to_right,color-mix(in_srgb,var(--color-blue-light-new)_40%,transparent),color-mix(in_srgb,var(--color-blue-light-new)_0%,transparent)_50%,color-mix(in_srgb,var(--color-blue-light-new)_40%,transparent))_1]";
const YEAR = "text-[40px] leading-[40px] font-bold tracking-[-0.05em] text-blue-light-new 2xl:text-[50px] 2xl:leading-[50px]";
const TITLE = "font-display text-milestone font-semibold text-white uppercase xl:max-2xl:text-[32px] xl:max-2xl:leading-[32px]";
const TEXT = "text-lead font-light tracking-[-0.03em] text-white/60 max-lg:text-[16px] max-lg:leading-[24px]";

/** the active dot of the homepage timeline */
const Dot = ({ className = "" }: { className?: string }) => (
  <span aria-hidden className={`grid size-[30px] shrink-0 place-items-center rounded-full bg-blue-light-new/20 backdrop-blur-glass ${className}`}>
    <span className="size-5 rounded-full bg-blue-light-new" />
  </span>
);
const Round = ({ src, size = "size-[100px] xl:size-[120px]" }: { src: string; size?: string }) => (
  <span className={`relative block ${size} shrink-0 overflow-hidden rounded-full border border-blue-light-new`}>
    <Image src={src} alt="" fill sizes="140px" className="object-cover" />
  </span>
);

/** dark stage like the homepage About block */
function Dark({ children }: { children: ReactNode }) {
  return (
    <div className="relative overflow-hidden bg-dark py-(--hg)">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 opacity-20">
          <Image src="/images/about/bg.jpg" alt="" fill sizes="100vw" className="object-cover" />
        </div>
        <div className="absolute inset-0 bg-dark/60" />
        <div className="absolute -top-[320px] -left-[320px] size-[800px] rounded-full bg-blue-light-new opacity-50 blur-[250px]" />
      </div>
      <div className="relative container-site">{children}</div>
    </div>
  );
}

const TIMELINES: { title: string; note: string; node: ReactNode }[] = [
  {
    title: "Лінія зліва, усе відкрито",
    note: "Точки й кольори нашого таймлайну, але вертикально: рік, назва, текст — без перемикання.",
    node: (
      <ol className="relative flex flex-col gap-10 before:absolute before:top-[15px] before:bottom-[15px] before:left-[14.5px] before:w-px before:bg-blue-light-new">
        {M.map((m) => (
          <li key={m.year} className="relative flex gap-[30px]">
            <Dot />
            <div className="flex flex-col gap-[10px]">
              <span className={YEAR}>{m.year}</span>
              <span className={TITLE}>{m.label}</span>
              <span className={`${TEXT} max-w-[760px]`}>{m.text}</span>
            </div>
          </li>
        ))}
      </ol>
    ),
  },
  {
    title: "Наші картки стосом",
    note: "Скляна картка з круглим фото й «01 / 05», як на головній, — тільки всі п'ять одна під одною, з лінією зліва.",
    node: (
      <ol className="relative flex flex-col gap-[10px] pl-[60px] before:absolute before:top-0 before:bottom-0 before:left-[14.5px] before:w-px before:bg-blue-light-new/60">
        {M.map((m, i) => (
          <li key={m.year} className="relative">
            <Dot className="absolute top-1/2 -left-[60px] -translate-y-1/2" />
            <div className={`${GLASS} flex flex-col items-center gap-[30px] p-[29px] md:flex-row xl:gap-10`}>
              <Round src={m.image} />
              <div className="flex flex-col gap-[15px]">
                <span className="text-label font-bold text-blue-light-new">
                  {pad(i + 1)} / {pad(M.length)}
                </span>
                <span className={TITLE}>
                  {m.year} — {m.label}
                </span>
                <span className={TEXT}>{m.text}</span>
              </div>
            </div>
          </li>
        ))}
      </ol>
    ),
  },
  {
    title: "Зигзаг по центральній лінії",
    note: "Картки по черзі зліва й справа від лінії, рік — на лінії. На телефоні стають в одну колонку.",
    node: (
      <ol className="relative flex flex-col gap-[30px] md:before:absolute md:before:top-0 md:before:bottom-0 md:before:left-1/2 md:before:w-px md:before:bg-blue-light-new/60">
        {M.map((m, i) => (
          <li key={m.year} className={`relative md:w-[calc(50%-40px)] ${i % 2 ? "md:ml-auto" : ""}`}>
            <Dot className={`absolute top-[29px] max-md:hidden ${i % 2 ? "-left-[55px]" : "-right-[55px]"}`} />
            <div className={`${GLASS} flex flex-col gap-[15px] p-[29px]`}>
              <div className="flex items-center gap-5">
                <Round src={m.image} size="size-[70px]" />
                <span className={YEAR}>{m.year}</span>
              </div>
              <span className={TITLE}>{m.label}</span>
              <span className={TEXT}>{m.text}</span>
            </div>
          </li>
        ))}
      </ol>
    ),
  },
  {
    title: "Акордеон: роки стосом, текст розгортається",
    note: "Як FAQ на головній: видно всі роки й назви, натиснувши — відкривається текст і фото. Компактно.",
    node: (
      <div className="flex flex-col gap-[10px]">
        {M.map((m, i) => (
          <details key={m.year} name="ms" open={i === 0} className={`${GLASS} group`}>
            <summary className="flex cursor-pointer list-none items-center gap-[30px] p-[29px] [&::-webkit-details-marker]:hidden">
              <span className={YEAR}>{m.year}</span>
              <span className={`${TITLE} flex-1`}>{m.label}</span>
              <span aria-hidden className="grid size-11 place-items-center rounded-full bg-blue-light-new text-white transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <div className="flex flex-col items-center gap-[30px] px-[29px] pb-[29px] md:flex-row">
              <Round src={m.image} />
              <span className={TEXT}>{m.text}</span>
            </div>
          </details>
        ))}
      </div>
    ),
  },
  {
    title: "Таблиця: рік зліва, текст справа",
    note: "Рядки з тонкими лініями: широка колонка з роком і назвою, праворуч текст. Спокійно, як хронологія в документі.",
    node: (
      <ol className="flex flex-col">
        {M.map((m) => (
          <li key={m.year} className="grid gap-5 border-t border-blue-light-new/30 py-[30px] last:border-b md:grid-cols-[280px_minmax(0,1fr)] md:gap-10">
            <div className="flex flex-col gap-[10px]">
              <span className={YEAR}>{m.year}</span>
              <span className="text-[18px] leading-[24px] font-extrabold tracking-[-0.05em] text-white">{m.label}</span>
            </div>
            <span className={TEXT}>{m.text}</span>
          </li>
        ))}
      </ol>
    ),
  },
  {
    title: "Фото замість точок",
    note: "Круглі фото стоять прямо на лінії — як «бусини»; праворуч рік, назва й текст.",
    node: (
      <ol className="relative flex flex-col gap-[30px] before:absolute before:top-[50px] before:bottom-[50px] before:left-[49.5px] before:w-px before:bg-blue-light-new xl:before:left-[59.5px]">
        {M.map((m) => (
          <li key={m.year} className="relative flex items-center gap-[30px] xl:gap-10">
            <Round src={m.image} />
            <div className="flex flex-col gap-[10px]">
              <span className={TITLE}>
                <span className="text-blue-light-new">{m.year}</span> — {m.label}
              </span>
              <span className={`${TEXT} max-w-[760px]`}>{m.text}</span>
            </div>
          </li>
        ))}
      </ol>
    ),
  },
  {
    title: "Великі роки на фоні",
    note: "Рік — величезним напівпрозорим числом позаду тексту; редакційний, «журнальний» вигляд.",
    node: (
      <ol className="flex flex-col gap-[30px]">
        {M.map((m, i) => (
          <li key={m.year} className={`relative flex flex-col gap-[10px] py-5 ${i % 2 ? "md:items-end md:text-right" : ""}`}>
            <span aria-hidden className={`pointer-events-none absolute -top-6 font-display text-[140px] leading-none font-bold text-blue-light-new/10 md:text-[200px] ${i % 2 ? "right-0" : "left-0"}`}>
              {m.year}
            </span>
            <span className="relative text-label font-bold text-blue-light-new">{m.year}</span>
            <span className={`relative ${TITLE}`}>{m.label}</span>
            <span className={`relative ${TEXT} max-w-[640px]`}>{m.text}</span>
          </li>
        ))}
      </ol>
    ),
  },
  {
    title: "Сітка карток 2 + 2 + 1",
    note: "Ті самі скляні картки, але сіткою по дві; останній етап — на всю ширину як підсумок «сьогодні».",
    node: (
      <ol className="grid gap-[10px] md:grid-cols-2">
        {M.map((m, i) => (
          <li key={m.year} className={`${GLASS} flex flex-col gap-5 p-[29px] ${i === M.length - 1 ? "md:col-span-2 md:flex-row md:items-center" : ""}`}>
            <Round src={m.image} />
            <div className="flex flex-col gap-[10px]">
              <span className={YEAR}>{m.year}</span>
              <span className={TITLE}>{m.label}</span>
              <span className={TEXT}>{m.text}</span>
            </div>
          </li>
        ))}
      </ol>
    ),
  },
  {
    title: "Широкі фото-смуги",
    note: "Кожен етап — смуга з фото на половину ширини (зрізаний кут, як у команди) і текстом поруч.",
    node: (
      <ol className="flex flex-col gap-[10px]">
        {M.map((m, i) => (
          <li key={m.year} className={`${GLASS} grid items-stretch md:grid-cols-2`}>
            <span className={`relative block aspect-[16/9] md:aspect-auto ${i % 2 ? "md:order-2" : ""}`}>
              <span className="absolute inset-0 overflow-hidden [clip-path:polygon(0_0,85%_0,100%_25%,100%_100%,0_100%)]">
                <Image src={m.image} alt="" fill sizes="600px" className="object-cover" />
              </span>
            </span>
            <span className="flex flex-col justify-center gap-[10px] p-[29px] xl:p-10">
              <span className={YEAR}>{m.year}</span>
              <span className={TITLE}>{m.label}</span>
              <span className={TEXT}>{m.text}</span>
            </span>
          </li>
        ))}
      </ol>
    ),
  },
  {
    title: "Компактний список із мініатюрами",
    note: "Найкоротший: рядок «рік — назва», під ним текст, праворуч маленьке фото; розділювачі — тонкі лінії.",
    node: (
      <ol className="flex flex-col">
        {M.map((m) => (
          <li key={m.year} className="flex items-center gap-5 border-b border-white/10 py-5 first:pt-0">
            <span className="flex flex-1 flex-col gap-1">
              <span className="text-[18px] leading-[24px] font-extrabold tracking-[-0.05em] text-white 2xl:text-[20px] 2xl:leading-[26px]">
                <span className="text-blue-light-new">{m.year}</span> — {m.label}
              </span>
              <span className="leading-[24px] text-white/60">{m.text}</span>
            </span>
            <Round src={m.image} size="size-[60px]" />
          </li>
        ))}
      </ol>
    ),
  },
];

/* ---------- 5A gallery ---------- */
const PH = {
  team: "/images/hero/office.jpg",
  office: "/images/about/office.jpg",
  karsten: "/images/team/karsten-ahlhoff.jpg",
  lars: "/images/team/lars-hemling.jpg",
  hans: "/images/team/hans-juergen-ahlhoff.jpg",
  desk: "/images/process/karsten-ahlhoff.jpg",
};
const Ph = ({ src, className = "", pos = "object-top" }: { src: string; className?: string; pos?: string }) => (
  <span className={`relative block overflow-hidden ${className}`}>
    <Image src={src} alt="" fill sizes="600px" className={`object-cover ${pos}`} />
  </span>
);
const GALLERIES: { title: string; note: string; node: ReactNode }[] = [
  { title: "Чотири рівні фото в ряд", note: "Найпростіше: рівна сітка 4 × 1 (на планшеті 2 × 2).", node: <div className="grid gap-[10px] md:grid-cols-2 xl:grid-cols-4">{[PH.team, PH.karsten, PH.lars, PH.hans].map((s) => <Ph key={s} src={s} className="aspect-[4/5]" />)}</div> },
  { title: "Одне велике + два малі", note: "Велике спільне фото керівників зліва, два портрети стосом справа.", node: <div className="grid gap-[10px] md:grid-cols-[2fr_1fr] md:grid-rows-2"><Ph src={PH.team} className="aspect-[4/3] md:row-span-2 md:aspect-auto" pos="object-[50%_30%]" /><Ph src={PH.karsten} className="aspect-[4/3]" /><Ph src={PH.lars} className="aspect-[4/3]" /></div> },
  { title: "Широке фото на всю ширину", note: "Одне панорамне фото офісу (aspect 21:9) — як пауза між блоками тексту.", node: <Ph src={PH.office} className="aspect-[21/9]" pos="object-[50%_35%]" /> },
  { title: "Фото в кутових рамках", note: "Кожне фото в CornerFrame, як на першому екрані — у стилі сайту.", node: <div className="grid gap-[30px] md:grid-cols-3">{[PH.karsten, PH.team, PH.lars].map((s) => <span key={s} className="relative block aspect-[4/5]"><CornerFrame className="absolute inset-0" /><Ph src={s} className="absolute! inset-[14px]" /></span>)}</div> },
  { title: "Зрізаний кут із синьою плашкою", note: "Як фото команди на головній: зрізаний правий верхній кут, під ним синя плашка.", node: <div className="grid gap-[10px] md:grid-cols-3">{[PH.karsten, PH.lars, PH.hans].map((s) => <span key={s} className="relative block aspect-[4/5]"><span aria-hidden className="absolute inset-[15px] bg-blue" /><span className="absolute inset-0 overflow-hidden [clip-path:polygon(0_0,75%_0,100%_25%,100%_100%,0_100%)]"><Image src={s} alt="" fill sizes="460px" className="object-cover object-top" /></span></span>)}</div> },
  { title: "Колаж із накладанням", note: "Три фото різного розміру частково накладаються одне на одне — живіше, «журнальна» верстка.", node: <div className="relative mx-auto aspect-[16/9] w-full max-w-[1000px]"><Ph src={PH.team} className="absolute! top-0 left-0 h-[80%] w-[55%] shadow-3" pos="object-[50%_30%]" /><Ph src={PH.karsten} className="absolute! top-[10%] right-[5%] h-[55%] w-[38%] shadow-3" /><Ph src={PH.lars} className="absolute! right-[20%] bottom-0 h-[45%] w-[30%] border-4 border-light shadow-3" /></div> },
  { title: "Стрічка, що прокручується", note: "Фото в один ряд із горизонтальним прокручуванням (на телефоні — свайпом); можна додавати скільки завгодно фото.", node: <div className="-mx-5 flex snap-x gap-[10px] overflow-x-auto px-5 pb-2 md:mx-0 md:px-0">{[PH.team, PH.karsten, PH.office, PH.lars, PH.hans, PH.desk].map((s) => <Ph key={s} src={s} className="aspect-[4/5] w-[280px] shrink-0 snap-start xl:w-[340px]" />)}</div> },
  { title: "Фото з підписами", note: "Під кожним фото — хто це й що робить: «Karsten Ahlhoff im Mandantengespräch» тощо.", node: <div className="grid gap-[10px] md:grid-cols-3">{[[PH.karsten, "Karsten Ahlhoff", "Geschäftsführer & Steuerberater"], [PH.lars, "Dr. Lars Hemling", "Geschäftsführer & Steuerberater"], [PH.hans, "Dr. Hans-Jürgen Ahlhoff", "Gründer, Senior Advisor"]].map(([s, n, r]) => <figure key={s} className={`${CARD} flex flex-col`}><Ph src={s} className="aspect-[4/3]" /><figcaption className="flex flex-col gap-1 p-5"><span className="font-extrabold tracking-[-0.05em]">{n}</span><span className="text-[13px] leading-[18px] text-dark/60">{r}</span></figcaption></figure>)}</div> },
  { title: "Мозаїка з цитатою", note: "Сітка фото, в одній клітинці замість фото — синя плитка з короткою фразою.", node: <div className="grid grid-cols-2 gap-[10px] md:grid-cols-4"><Ph src={PH.team} className="col-span-2 row-span-2 aspect-square" pos="object-[50%_30%]" /><Ph src={PH.karsten} className="aspect-square" /><div className="flex aspect-square flex-col justify-end bg-blue p-5 text-white shadow-button-inset"><span className="font-display text-[26px] leading-[26px] font-bold uppercase">Seit 1981 in Charlottenburg</span></div><div className="flex aspect-square flex-col justify-end bg-dark p-5 text-white"><span className="font-display text-[26px] leading-[26px] font-bold uppercase">Zwei Generationen</span></div><Ph src={PH.lars} className="aspect-square" /></div> },
  { title: "Темна смуга з фото", note: "Фото на темному фоні блоку «Über uns» — контрастна вставка між світлими секціями.", node: <div className="bg-dark p-[30px] md:p-10"><div className="grid gap-[10px] md:grid-cols-3">{[PH.team, PH.karsten, PH.hans].map((s) => <Ph key={s} src={s} className="aspect-[4/3] border border-blue-light-new/40" pos="object-[50%_25%]" />)}</div></div> },
];

/* ---------- 5B facts ---------- */
const FACTS_OK = [
  { title: "Steuerberaterkammer Berlin", text: "Zuständige Kammer — Berufsrecht nach StBerG", src: "Impressum" },
  { title: "HRB 10855", text: "Amtsgericht Charlottenburg", src: "Impressum" },
  { title: "DATEV Unternehmen online", text: "Digitale Belege und Buchhaltung, DIGI-BEL", src: "alte Website (Werte)" },
  { title: "Vier Sprachen", text: "Deutsch, Englisch, Türkisch, Chinesisch", src: "alte Website (Werte)" },
];

function Section({ n, title, note, children }: { n: string; title: string; note: ReactNode; children: ReactNode }) {
  return (
    <section aria-label={title} className="flex flex-col gap-(--hg) border-t-4 border-blue pt-(--hg) pb-[calc(var(--vs)*120px)]">
      <header className="container-site flex flex-col gap-[10px]">
        <p className="text-label font-bold text-blue uppercase">{n}</p>
        <h2 className="font-display text-h3-lg font-bold uppercase">{title}</h2>
        <div className="max-w-[860px] text-[16px] leading-[24px] text-dark/70">{note}</div>
      </header>
      {children}
    </section>
  );
}
const Label = ({ k, title, note }: { k: string; title: string; note: string }) => (
  <div className="container-site flex flex-col gap-1">
    <h3 className="text-[18px] leading-[24px] font-extrabold tracking-[-0.05em] text-blue 2xl:text-[20px] 2xl:leading-[26px]">
      {k} — {title}
    </h3>
    <p className="text-[14px] leading-5 text-dark/60">{note}</p>
  </div>
);

export default function UeberUnsIdeenPage() {
  return (
    <main className="subpage flex flex-col">
      <div className="container-site flex flex-col gap-[10px] pt-[110px] pb-(--hg) md:pt-[140px] lg:pt-[190px] 2xl:pt-[210px]">
        <h1 className="font-display text-h2 font-bold uppercase">
          Тест: <span className="text-blue">Über uns, раунд 2</span>
        </h1>
        <p className="max-w-[860px] text-lead text-dark/80 max-xl:text-[16px] max-xl:leading-[24px]">
          2C (фото засновника) і пункт 4 (звернення як цитата) вже стоять на сторінці Über uns. Тут: 10 таймлайнів «стовпчиком», 10 варіантів
          галереї та перевірені факти.
        </p>
      </div>

      <Section n="Пункт 1" title="Наш таймлайн стовпчиком — 10 версій" note="Усе на темному фоні блоку «Über uns», з його точками, кольорами й шрифтами. Стоятиме на місці теперішнього темного блоку (замість слайдера історії).">
        {TIMELINES.map((t, i) => (
          <div key={t.title} className="flex flex-col gap-5">
            <Label k={`T${i + 1}`} title={t.title} note={t.note} />
            <Dark>{t.node}</Dark>
          </div>
        ))}
      </Section>

      <Section
        n="Пункт 5A"
        title="Фото з офісу — де і як"
        note={
          <>
            <b>Де:</b> раджу між блоком «Wofür wir stehen» і командою — після цінностей логічно показати людей і місце, де працюють; або одразу після
            звернення Karsten Ahlhoff. Нижче 10 варіантів з наявних власних фото; справжні фото офісу й команди за роботою (фотограф) зроблять блок
            значно сильнішим.
          </>
        }
      >
        {GALLERIES.map((g, i) => (
          <div key={g.title} className="flex flex-col gap-5">
            <Label k={`G${i + 1}`} title={g.title} note={g.note} />
            <div className="container-site">{g.node}</div>
          </div>
        ))}
      </Section>

      <Section
        n="Пункт 5B"
        title="Перевірені факти — де і як"
        note={
          <>
            <b>Перевірено:</b> Steuerberaterkammer Berlin і HRB 10855 (Impressum), DATEV Unternehmen online / DIGI-BEL і чотири мови (тексти
            старого сайту). <b>Не перевірено, тому прибрав:</b> «DATEV-Mitglied» і «anerkannt seit 1981». Логотипи Kammer і DATEV — лише з
            дозволу, тому текстом.
          </>
        }
      >
        <div className="flex flex-col gap-5">
          <Label k="F1" title="Синя смуга першого екрана" note="Замість загальних фактів головної — факти про фірму, в тій самій синій смузі під фото (InfoBar). Найпомітніше місце." />
          <div className="container-site">
            <InfoBar
              items={[
                { title: "Steuerberaterkammer", text: "Berlin", icon: "/images/hero/icon-location.svg" },
                { title: "HRB 10855", text: "AG Charlottenburg", icon: "/images/hero/icon-layers.svg" },
                { title: "DATEV online", text: "Belege digital", icon: "/images/hero/icon-user.svg" },
                { title: "4 Sprachen", text: "DE · EN · TR · ZH", icon: "/images/hero/icon-star.svg" },
              ]}
            />
          </div>
        </div>
        <div className="flex flex-col gap-5">
          <Label k="F2" title="Рядок карток після «Wofür wir stehen»" note="Чотири блакитні скляні картки (як фільтр блогу) з галочкою — продовження цінностей фактами." />
          <ul className="container-site grid gap-[10px] md:grid-cols-2 xl:grid-cols-4">
            {FACTS_OK.map((f) => (
              <li key={f.title} className="flex flex-col gap-[10px] border border-blue/20 bg-blue/5 p-[29px] backdrop-blur-glass">
                <span className="grid size-10 place-items-center rounded-full bg-blue text-white shadow-button-inset">✓</span>
                <span className="font-extrabold tracking-[-0.05em]">{f.title}</span>
                <span className="text-[14px] leading-[22px] text-dark/60">{f.text}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-5">
          <Label k="F3" title="Тонкий рядок над контактами" note="Ненав'язливо: одна лінія з чотирма фактами через крапку-розділювач, перед формою «Bereit für ein erstes Gespräch?»." />
          <ul className="container-site flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-y border-dark/10 py-5 text-[14px] leading-5 text-dark/70">
            {FACTS_OK.map((f, i) => (
              <li key={f.title} className="flex items-center gap-6">
                {i > 0 && <span aria-hidden className="size-1.5 rounded-full bg-blue" />}
                <span>
                  <b className="text-dark">{f.title}</b> · {f.text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </main>
  );
}
