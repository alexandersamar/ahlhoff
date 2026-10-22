"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import Button, { ButtonArrow, buttonClassName } from "@/components/Button";
import CornerFrame from "@/components/CornerFrame";
import { ROUTES } from "@/lib/routes";
import { CARD } from "@/lib/styles";

const PHOTO = "/images/team/karsten-ahlhoff.jpg";
const NAME = "Karsten Ahlhoff";
const ROLE = "Geschäftsführer & Steuerberater";
const TEL = "tel:+49303069850";

/** the slider arrow file, tinted with currentColor */
function Arrow({ dir = "prev", className = "" }: { dir?: "prev" | "next"; className?: string }) {
  return (
    <span
      aria-hidden
      className={`block h-[14.3536px] w-[15.8107px] shrink-0 bg-current ${className}`}
      style={{ mask: `url(/images/specializations/arrow-${dir}.svg) center / 100% 100% no-repeat` }}
    />
  );
}

function Avatar({ size = "size-16", dot = true }: { size?: string; dot?: boolean }) {
  return (
    <span className={`relative ${size} shrink-0 overflow-hidden rounded-full`}>
      <Image src={PHOTO} alt="" fill sizes="120px" className="object-cover object-top" />
      {dot && <span aria-hidden className="absolute right-1 bottom-1 size-3 rounded-full border-2 border-white bg-blue" />}
    </span>
  );
}

const Name = ({ light = false }: { light?: boolean }) => (
  <span className="flex flex-col gap-1">
    <span className="text-[18px] leading-[26px] font-bold 2xl:text-[20px]">{NAME}</span>
    <span className={`text-[13px] leading-[18px] ${light ? "text-white/60" : "text-dark/60"}`}>{ROLE}</span>
  </span>
);
const TITLE = "font-display text-h3 font-bold uppercase";
const TEXT = "Wir prüfen, was das für Sie bedeutet — persönlich, verständlich und mit konkreten Empfehlungen.";

/* ---------- contact card ---------- */
const CARDS: { title: string; note: string; node: ReactNode }[] = [
  {
    title: "Темна картка",
    note: "Темно-синій фон (як банер «Artikel teilen» і футер), білий текст, червона кнопка. Сильно виділяється поруч зі змістом.",
    node: (
      <div className="flex flex-col gap-5 bg-dark p-[30px] text-white">
        <div className="flex items-center gap-4">
          <Avatar />
          <Name light />
        </div>
        <p className={TITLE}>Fragen zu <span className="text-blue-light-new">diesem Thema?</span></p>
        <p className="leading-[26px] tracking-[-0.03em] text-white/70">{TEXT}</p>
        <Button href={ROUTES.kontakt} size="sm">Erstgespräch vereinbaren</Button>
        <a href={TEL} className="font-bold text-blue-light-new transition-colors hover:text-white">(030) 306985-0</a>
      </div>
    ),
  },
  {
    title: "Синя картка",
    note: "Фірмовий синій із внутрішньою тінню (як блок форми на головній). Кнопка — біла контурна.",
    node: (
      <div className="flex flex-col gap-5 bg-blue p-[30px] text-white shadow-button-inset">
        <div className="flex items-center gap-4">
          <Avatar dot={false} />
          <Name light />
        </div>
        <p className={TITLE}>Fragen zu diesem Thema?</p>
        <p className="leading-[26px] tracking-[-0.03em] text-white/80">{TEXT}</p>
        <Link href={ROUTES.kontakt} className="group flex h-[50px] items-center justify-center gap-[10px] rounded-pill border border-white/40 px-6 font-bold transition-colors hover:border-white hover:bg-white/10">
          Erstgespräch vereinbaren
        </Link>
        <a href={TEL} className="font-bold transition-colors hover:text-white/60">(030) 306985-0</a>
      </div>
    ),
  },
  {
    title: "Велике фото зверху зі зрізаним кутом",
    note: "Фото на всю ширину картки зі зрізаним кутом і синьою плашкою, як у команди та великої картки блогу. Ім'я і текст під ним.",
    node: (
      <div className={`${CARD} flex flex-col`}>
        <span className="relative block aspect-[4/3]">
          <span aria-hidden className="absolute inset-[15px] bg-blue" />
          <span className="absolute inset-0 overflow-hidden [clip-path:polygon(0_0,74%_0,100%_33%,100%_100%,0_100%)]">
            <Image src={PHOTO} alt="" fill sizes="380px" className="object-cover object-top" />
          </span>
        </span>
        <span className="flex flex-col gap-5 p-[30px]">
          <Name />
          <span className="h-px bg-dark/10" />
          <p className={TITLE}>Fragen zu diesem Thema?</p>
          <Button href={ROUTES.kontakt} size="sm">Erstgespräch vereinbaren</Button>
        </span>
      </div>
    ),
  },
  {
    title: "Фото в рамці, по центру",
    note: "Кругле фото по центру в кутовій рамці (CornerFrame, як фото на сторінках), усе вирівняно по центру.",
    node: (
      <div className={`${CARD} flex flex-col items-center gap-5 p-[30px] text-center`}>
        <span className="relative size-[120px]">
          <CornerFrame className="absolute inset-0" />
          <span className="absolute inset-[10px] overflow-hidden">
            <Image src={PHOTO} alt="" fill sizes="100px" className="object-cover object-top" />
          </span>
        </span>
        <Name />
        <p className={TITLE}>Fragen zu diesem Thema?</p>
        <p className="leading-[26px] tracking-[-0.03em] text-dark/60">{TEXT}</p>
        <Button href={ROUTES.kontakt} size="sm">Erstgespräch vereinbaren</Button>
      </div>
    ),
  },
  {
    title: "Цитата",
    note: "Замість заголовка — цитата від імені консультанта курсивом (як цитата на сторінці Kontakt), під нею лінія, ім'я і кнопка.",
    node: (
      <figure className={`${CARD} flex flex-col gap-5 p-[30px]`}>
        <p className="flex items-center gap-[10px] text-label font-bold text-blue uppercase">
          <span aria-hidden className="h-px w-5 bg-current" />
          Ihr Ansprechpartner
        </p>
        <blockquote className="text-[18px] leading-[28px] font-light italic">„Schreiben Sie uns Ihre Frage — wir melden uns innerhalb von 24 Stunden.“</blockquote>
        <span className="h-px bg-dark/10" />
        <figcaption className="flex items-center gap-4">
          <Avatar size="size-12" dot={false} />
          <Name />
        </figcaption>
        <Button href={ROUTES.kontakt} size="sm">Erstgespräch vereinbaren</Button>
      </figure>
    ),
  },
  {
    title: "Дві кнопки: дзвінок і запис",
    note: "Без довгого тексту. Дві рівні кнопки одна під одною: червона «Erstgespräch vereinbaren» і контурна з номером телефону (як у банері CTA).",
    node: (
      <div className={`${CARD} flex flex-col gap-5 p-[30px]`}>
        <div className="flex items-center gap-4">
          <Avatar />
          <Name />
        </div>
        <p className={TITLE}>Fragen zu diesem Thema?</p>
        <div className="flex flex-col gap-[10px]">
          <Button href={ROUTES.kontakt} size="sm">Erstgespräch vereinbaren</Button>
          <a href={TEL} className={buttonClassName("outline", "sm")}>(030) 306985-0</a>
        </div>
      </div>
    ),
  },
  {
    title: "Синя смуга зверху з фото",
    note: "Зверху синя смуга, кругле фото «наїжджає» на неї з білою рамкою; нижче — по центру ім'я, текст і кнопка.",
    node: (
      <div className={`${CARD} flex flex-col items-center text-center`}>
        <span className="h-[70px] w-full bg-blue shadow-button-inset" />
        <span className="-mt-[46px] rounded-full border-4 border-white shadow-3">
          <Avatar size="size-[84px]" dot={false} />
        </span>
        <span className="flex flex-col items-center gap-5 p-[30px] pt-4">
          <Name />
          <p className="leading-[26px] tracking-[-0.03em] text-dark/60">{TEXT}</p>
          <Button href={ROUTES.kontakt} size="sm">Erstgespräch vereinbaren</Button>
        </span>
      </div>
    ),
  },
  {
    title: "Без картки, лінія зліва",
    note: "Фону немає — лише синя лінія зліва (як активний пункт змісту). Легко, не конкурує зі змістом над нею.",
    node: (
      <div className="flex flex-col gap-5 border-l-2 border-blue py-2 pl-[30px]">
        <div className="flex items-center gap-4">
          <Avatar />
          <Name />
        </div>
        <p className={TITLE}>Fragen zu diesem Thema?</p>
        <p className="leading-[26px] tracking-[-0.03em] text-dark/60">{TEXT}</p>
        <Link href={ROUTES.kontakt} className="group flex items-center gap-[10px] font-bold text-blue transition-colors hover:text-red-dark">
          Erstgespräch vereinbaren <ButtonArrow variant="outline" />
        </Link>
      </div>
    ),
  },
  {
    title: "Скляна блакитна, як фільтр",
    note: "Блакитна панель із рамкою і розмиттям фону (як фільтр тем і «Praxistipp»). Телефон і e-mail — рядками з іконками в кружках.",
    node: (
      <div className="flex flex-col gap-5 border border-blue/20 bg-blue/5 p-[29px] backdrop-blur-glass">
        <div className="flex items-center gap-4">
          <Avatar />
          <Name />
        </div>
        <p className={TITLE}>Fragen zu diesem Thema?</p>
        <Button href={ROUTES.kontakt} size="sm">Erstgespräch vereinbaren</Button>
        <div className="flex flex-col gap-[10px]">
          {[
            { icon: "/images/social/phone.svg", label: "(030) 306985-0", href: TEL },
            { icon: "/images/social/mail.svg", label: "email@ahlhoff.de", href: "mailto:email@ahlhoff.de" },
          ].map((c) => (
            <a key={c.href} href={c.href} className="group flex items-center gap-[14px] font-bold text-blue transition-colors hover:text-red-dark">
              <span className="grid size-10 place-items-center rounded-full bg-blue shadow-button-inset transition-[background-color] group-hover:bg-red-dark">
                <Image src={c.icon} alt="" width={18} height={18} />
              </span>
              {c.label}
            </a>
          ))}
        </div>
      </div>
    ),
  },
  {
    title: "Зі статусом «зараз на зв'язку»",
    note: "Біла картка; під ім'ям — рядок із пульсуючою крапкою «Mo–Fr 9–18 Uhr erreichbar», щоб було видно, що можна подзвонити одразу.",
    node: (
      <div className={`${CARD} flex flex-col gap-5 p-[30px]`}>
        <div className="flex items-center gap-4">
          <Avatar dot={false} />
          <Name />
        </div>
        <p className="flex items-center gap-[10px] border border-blue/20 bg-blue/5 px-[14px] py-[7px] text-[13px] leading-[18px] text-dark/80">
          <span className="relative flex size-2">
            <span className="absolute inset-0 animate-ping rounded-full bg-blue/60" />
            <span className="relative size-2 rounded-full bg-blue" />
          </span>
          Mo–Fr 9–18 Uhr erreichbar
        </p>
        <p className={TITLE}>Fragen zu diesem Thema?</p>
        <Button href={ROUTES.kontakt} size="sm">Erstgespräch vereinbaren</Button>
        <a href={TEL} className="font-bold text-blue transition-colors hover:text-red-dark">(030) 306985-0</a>
      </div>
    ),
  },
];

/* ---------- copy link ---------- */
function useCopy() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* blocked */
    }
  };
  return { copied, copy };
}

/** a pure-CSS "two sheets" copy glyph (test only) */
const CopyGlyph = () => (
  <span aria-hidden className="relative block size-4">
    <span className="absolute top-0 left-0 size-[11px] rounded-[2px] border-[1.5px] border-current" />
    <span className="absolute right-0 bottom-0 size-[11px] rounded-[2px] border-[1.5px] border-current bg-dark" />
  </span>
);

const COPY: { title: string; note: string; render: (c: { copied: boolean; copy: () => void }) => ReactNode }[] = [
  {
    title: "Біла пігулка",
    note: "Суцільна біла пігулка з синім текстом — найпомітніша на темному фоні; після копіювання стає синьою.",
    render: ({ copied, copy }) => (
      <button type="button" onClick={copy} className={`h-13 rounded-pill px-6 font-bold transition-colors ${copied ? "bg-blue-light-new text-white" : "bg-white text-blue hover:bg-white/80"}`}>
        {copied ? "Link kopiert ✓" : "Link kopieren"}
      </button>
    ),
  },
  {
    title: "Контурна з іконкою",
    note: "Як зараз, але з іконкою копіювання перед текстом; hover — біла рамка і легкий фон.",
    render: ({ copied, copy }) => (
      <button type="button" onClick={copy} className="flex h-13 items-center gap-[10px] rounded-pill border border-white/40 px-6 font-bold transition-colors hover:border-white hover:bg-white/10">
        <CopyGlyph />
        {copied ? "Kopiert ✓" : "Link kopieren"}
      </button>
    ),
  },
  {
    title: "Кружок, як інші",
    note: "Ще один синій кружок 52 px з іконкою копіювання — у ряд із LinkedIn, XING, Facebook, e-mail. Підказка з'являється після кліку.",
    render: ({ copied, copy }) => (
      <span className="relative flex">
        <button type="button" onClick={copy} aria-label="Link kopieren" className="grid size-13 place-items-center rounded-full bg-blue shadow-button-inset transition-[background-color,box-shadow] hover:bg-red-dark hover:shadow-button-inset-hover">
          <CopyGlyph />
        </button>
        <span className={`pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 bg-white px-3 py-1 text-[13px] whitespace-nowrap text-dark transition-opacity ${copied ? "opacity-100" : "opacity-0"}`}>
          Link kopiert
        </span>
      </span>
    ),
  },
  {
    title: "Синя пігулка",
    note: "Синя пігулка з внутрішньою тінню, як кружки поруч; hover — червона.",
    render: ({ copied, copy }) => (
      <button type="button" onClick={copy} className="flex h-13 items-center gap-[10px] rounded-pill bg-blue px-6 font-bold shadow-button-inset transition-[background-color,box-shadow] hover:bg-red-dark hover:shadow-button-inset-hover">
        <CopyGlyph />
        {copied ? "Kopiert ✓" : "Link kopieren"}
      </button>
    ),
  },
  {
    title: "Червона пігулка",
    note: "Головна червона кнопка сайту. Помітно, але червоний уже є в CTA поруч.",
    render: ({ copied, copy }) => (
      <button type="button" onClick={copy} className={buttonClassName("primary", "sm")}>
        {copied ? "Link kopiert ✓" : "Link kopieren"}
      </button>
    ),
  },
  {
    title: "Текстове посилання",
    note: "Без рамки: білий текст з іконкою і підкресленням; найтихіший варіант.",
    render: ({ copied, copy }) => (
      <button type="button" onClick={copy} className="flex items-center gap-[10px] px-2 font-bold underline decoration-white/40 underline-offset-4 transition-colors hover:text-blue-light-new hover:decoration-current">
        <CopyGlyph />
        {copied ? "Link kopiert ✓" : "Link kopieren"}
      </button>
    ),
  },
  {
    title: "Поле з адресою",
    note: "Як поле форми на головній (white/10, рамка white/20): видно адресу статті, а справа кнопка «Kopieren».",
    render: ({ copied, copy }) => (
      <span className="flex h-13 items-center gap-2 border border-white/20 bg-white/10 pr-1 pl-4">
        <span className="max-w-[160px] truncate text-[14px] text-white/60">ahlhoff.de/blog/e-rechnung…</span>
        <button type="button" onClick={copy} className="h-11 bg-white px-4 text-[14px] font-bold text-blue transition-colors hover:bg-white/80">
          {copied ? "✓" : "Kopieren"}
        </button>
      </span>
    ),
  },
  {
    title: "Квадратний тег",
    note: "Квадратна кнопка в стилі тегів фільтра (white 5 %, рамка white 20 %).",
    render: ({ copied, copy }) => (
      <button type="button" onClick={copy} className="flex h-13 items-center gap-[10px] border border-white/20 bg-white/5 px-5 font-bold transition-colors hover:border-white/60 hover:bg-white/10">
        <CopyGlyph />
        {copied ? "Kopiert ✓" : "Link kopieren"}
      </button>
    ),
  },
  {
    title: "Пігулка, що «заповнюється»",
    note: "Контурна; після кліку зліва направо заливається світло-синім і показує «Kopiert ✓».",
    render: ({ copied, copy }) => (
      <button type="button" onClick={copy} className="relative h-13 overflow-hidden rounded-pill border border-white/40 px-6 font-bold transition-colors hover:border-white">
        <span aria-hidden className={`absolute inset-0 origin-left bg-blue-light-new transition-transform duration-500 ${copied ? "scale-x-100" : "scale-x-0"}`} />
        <span className="relative">{copied ? "Kopiert ✓" : "Link kopieren"}</span>
      </button>
    ),
  },
  {
    title: "Світло-синя контурна",
    note: "Рамка і текст світло-сині (blue-light-new, як посилання на темному); hover — білі.",
    render: ({ copied, copy }) => (
      <button type="button" onClick={copy} className="flex h-13 items-center gap-[10px] rounded-pill border border-blue-light-new/60 px-6 font-bold text-blue-light-new transition-colors hover:border-white hover:text-white">
        <CopyGlyph />
        {copied ? "Kopiert ✓" : "Link kopieren"}
      </button>
    ),
  },
];

function CopyDemo({ render }: { render: (c: { copied: boolean; copy: () => void }) => ReactNode }) {
  const c = useCopy();
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-4 bg-dark px-[30px] py-5 text-white sm:justify-between">
      <p className="text-[18px] leading-[24px] font-extrabold tracking-[-0.05em] 2xl:text-[20px] 2xl:leading-[26px]">Artikel teilen</p>
      <div className="flex flex-wrap items-center gap-[10px]">
        {["linkedin", "xing", "facebook"].map((n) => (
          <span key={n} className="grid size-13 place-items-center rounded-full bg-blue shadow-button-inset">
            <Image src={`/images/footer/${n}.svg`} alt="" width={20} height={20} className="size-5 brightness-0 invert" />
          </span>
        ))}
        <span className="grid size-13 place-items-center rounded-full bg-blue shadow-button-inset">
          <Image src="/images/social/mail.svg" alt="" width={20} height={20} className="size-5" />
        </span>
        {render(c)}
      </div>
    </div>
  );
}

/* ---------- back link ---------- */
const BACK: { title: string; note: string; node: ReactNode }[] = [
  {
    title: "Контурна пігулка",
    note: "Контурна кнопка 50 px зі стрілкою слайдера; hover — червона, як «Kontakt aufnehmen».",
    node: (
      <Link href={ROUTES.blog} className="flex h-[50px] items-center gap-[10px] rounded-pill border border-blue/40 px-6 font-bold text-blue transition-colors hover:border-red-dark/40 hover:bg-red-dark/5 hover:text-red-dark">
        <Arrow /> Zur Übersicht
      </Link>
    ),
  },
  {
    title: "Синій кружок + текст",
    note: "Синій кружок 52 px зі стрілкою (як соцкнопки), поруч текст; hover — кружок червоніє.",
    node: (
      <Link href={ROUTES.blog} className="group flex items-center gap-4 font-bold text-blue transition-colors hover:text-red-dark">
        <span className="grid size-13 place-items-center rounded-full bg-blue text-white shadow-button-inset transition-[background-color,box-shadow] group-hover:bg-red-dark group-hover:shadow-button-inset-hover">
          <Arrow />
        </span>
        Zurück zur Übersicht
      </Link>
    ),
  },
  {
    title: "Текст + стрілка слайдера",
    note: "Як зараз, але «←» замінена справжньою стрілкою; при наведенні вона трохи зсувається вліво.",
    node: (
      <Link href={ROUTES.blog} className="group flex items-center gap-[10px] font-bold text-blue transition-colors hover:text-red-dark">
        <Arrow className="transition-transform group-hover:-translate-x-1" /> Zurück zur Übersicht
      </Link>
    ),
  },
  {
    title: "Панель на всю ширину",
    note: "Блакитна панель, як фільтр і пагінація блогу: зліва стрілка і «Alle Artikel», справа кількість «14 Artikel».",
    node: (
      <Link href={ROUTES.blog} className="group flex w-full items-center justify-between gap-5 border border-blue/20 bg-blue/5 px-[29px] py-[19px] font-bold text-blue backdrop-blur-glass transition-colors hover:border-red-dark/40 hover:bg-red-dark/5 hover:text-red-dark">
        <span className="flex items-center gap-[10px]">
          <Arrow /> Alle Artikel
        </span>
        <span className="text-[13px] font-normal text-dark/60">14 Artikel</span>
      </Link>
    ),
  },
  {
    title: "Підпис-«брова»",
    note: "Великими літерами, як підписи над заголовками («— BLOG & NEWS»), з лінією; hover — лінія подовжується.",
    node: (
      <Link href={ROUTES.blog} className="group flex items-center gap-[10px] text-label font-bold text-blue uppercase transition-colors hover:text-red-dark">
        <span aria-hidden className="h-px w-5 bg-current transition-[width] group-hover:w-10" />
        Zurück zu Blog &amp; News
      </Link>
    ),
  },
  {
    title: "Пігулка слайдера + текст",
    note: "Синя пігулка 64×44 зі стрілкою, як у слайдерах і пагінації, поруч текст.",
    node: (
      <Link href={ROUTES.blog} className="group flex items-center gap-4 font-bold text-blue transition-colors hover:text-red-dark">
        <span className="flex h-[44px] w-[64px] items-center justify-center rounded-pill bg-blue text-white shadow-button-inset transition-[background-color,box-shadow] group-hover:bg-red-dark group-hover:shadow-button-inset-hover">
          <Arrow />
        </span>
        Zurück zur Übersicht
      </Link>
    ),
  },
  {
    title: "Попередня / наступна стаття",
    note: "Замість одного посилання — навігація між статтями: дві картки з назвами, посередині «Alle Artikel».",
    node: (
      <div className="grid w-full gap-[10px] sm:grid-cols-2">
        {[
          { dir: "prev" as const, label: "Vorheriger Artikel", title: "Holding-GmbH: Wann lohnt sich die Struktur?" },
          { dir: "next" as const, label: "Nächster Artikel", title: "Handwerker und Haushaltshilfe: So sparen Sie Steuern" },
        ].map((x) => (
          <Link key={x.dir} href={ROUTES.blog} className={`group ${CARD} flex items-center gap-4 p-5 ${x.dir === "next" ? "flex-row-reverse text-right" : ""}`}>
            <span className="text-blue transition-colors group-hover:text-red-dark">
              <Arrow dir={x.dir} />
            </span>
            <span className="flex flex-col gap-1">
              <span className="text-[13px] leading-[18px] text-dark/60">{x.label}</span>
              <span className="leading-[22px] font-bold transition-colors group-hover:text-blue">{x.title}</span>
            </span>
          </Link>
        ))}
      </div>
    ),
  },
  {
    title: "Підкреслення, що росте",
    note: "Текст зі стрілкою; під ним тонка лінія, яка при наведенні розтягується на всю ширину.",
    node: (
      <Link href={ROUTES.blog} className="group relative flex items-center gap-[10px] pb-[6px] font-bold text-blue transition-colors hover:text-red-dark">
        <Arrow /> Zurück zur Übersicht
        <span aria-hidden className="absolute bottom-0 left-0 h-px w-5 bg-current transition-[width] group-hover:w-full" />
      </Link>
    ),
  },
  {
    title: "Біла картка-рядок",
    note: "Біла картка (як картки статей) на всю ширину: «Weitere Artikel entdecken» зліва, кружок зі стрілкою справа.",
    node: (
      <Link href={ROUTES.blog} className={`group ${CARD} flex w-full items-center justify-between gap-5 p-[30px]`}>
        <span className="flex flex-col gap-1">
          <span className="text-label font-bold text-blue uppercase">Blog &amp; News</span>
          <span className="text-[18px] leading-[24px] font-extrabold tracking-[-0.05em] transition-colors group-hover:text-blue">Weitere Artikel entdecken</span>
        </span>
        <span className="grid size-13 shrink-0 place-items-center rounded-full bg-blue text-white shadow-button-inset transition-[background-color,box-shadow] group-hover:bg-red-dark group-hover:shadow-button-inset-hover">
          <Arrow dir="next" />
        </span>
      </Link>
    ),
  },
  {
    title: "Червона пігулка «Alle Artikel»",
    note: "Головна червона кнопка зі стрілкою ↗ (як «Erstgespräch vereinbaren»): «Alle Artikel ansehen».",
    node: (
      <Button href={ROUTES.blog} size="sm">
        Alle Artikel ansehen
      </Button>
    ),
  },
];

function Section({ i, prefix, title, note, children }: { i: number; prefix: string; title: string; note: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-5">
      <header className="flex flex-col gap-1">
        <h3 className="text-[18px] leading-[24px] font-extrabold tracking-[-0.05em] text-blue">
          {prefix} {i + 1} — {title}
        </h3>
        <p className="text-[14px] leading-5 text-dark/60">{note}</p>
      </header>
      {children}
    </div>
  );
}

function Group({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-(--hg) border-t border-dark/10 py-(--hg)">
      <h2 id={id} className="container-site font-display text-h3 font-bold uppercase">
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function ArticleElementVariants() {
  return (
    <>
      <Group id="g-card" title="Картка контактної особи">
        {/* the sidebar width (380 × --s) */}
        <div className="container-site grid gap-x-[30px] gap-y-(--hg) md:grid-cols-2 xl:grid-cols-3">
          {CARDS.map((v, i) => (
            <Section key={v.title} i={i} prefix="К" title={v.title} note={v.note}>
              <div className="w-full max-w-[380px]">{v.node}</div>
            </Section>
          ))}
        </div>
      </Group>
      <Group id="g-copy" title="Кнопка «Link kopieren»">
        <div className="container-site grid gap-(--hg) lg:max-w-[calc(var(--s)*960px+80px)]">
          {COPY.map((v, i) => (
            <Section key={v.title} i={i} prefix="L" title={v.title} note={v.note}>
              <CopyDemo render={v.render} />
            </Section>
          ))}
        </div>
      </Group>
      <Group id="g-back" title="«Zurück zur Übersicht»">
        <div className="container-site grid gap-x-[30px] gap-y-(--hg) md:grid-cols-2">
          {BACK.map((v, i) => (
            <Section key={v.title} i={i} prefix="Z" title={v.title} note={v.note}>
              <div className="flex">{v.node}</div>
            </Section>
          ))}
        </div>
      </Group>
    </>
  );
}
