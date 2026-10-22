import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ButtonArrow } from "@/components/Button";
import { formatDate, type Article } from "@/lib/blog";
import { article as articleHref } from "@/lib/routes";
import { CARD } from "@/lib/styles";

/** a copy of ArticleCard with the button slot replaced */
function Card({ article, cta }: { article: Article; cta: ReactNode }) {
  return (
    <Link href={articleHref(article.slug)} className={`${CARD} group flex h-full flex-col`}>
      <span className="relative block aspect-[16/10] overflow-hidden">
        <Image
          src={article.image.src}
          alt=""
          fill
          sizes="(min-width: 1280px) 460px, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </span>
      <span className="flex flex-1 flex-col gap-[10px] p-[30px] max-md:p-5">
        <span className="flex flex-wrap items-center gap-x-[10px] text-label font-bold text-blue uppercase">
          {article.category}
          <span aria-hidden className="h-px w-3 bg-current opacity-40" />
          <time dateTime={article.date} className="font-normal tracking-normal text-dark/60 normal-case">
            {formatDate(article.date)}
          </time>
        </span>
        <span className="text-[18px] leading-[24px] font-extrabold tracking-[-0.05em] transition-colors group-hover:text-blue 2xl:text-[20px] 2xl:leading-[26px]">
          {article.title}
        </span>
        <span className="leading-[26px] tracking-[-0.03em] text-dark/60">{article.excerpt}</span>
        <span className="mt-auto flex pt-[10px]">{cta}</span>
      </span>
    </Link>
  );
}

/** the red button's ↗ → → turn, on blue / red surfaces */
const WHITE_ARROW = <ButtonArrow variant="primary" />;
/** the outline button's → → ↘ turn */
const BLUE_ARROW = <ButtonArrow variant="outline" />;

const PILL = "flex items-center justify-center gap-[10px] rounded-pill font-bold";

const VARIANTS: { title: string; note: string; cta: ReactNode }[] = [
  {
    title: "Текст + стрілка кнопки (зараз на сайті)",
    note: "Як було, тільки «→» замінена стрілкою контурної кнопки: синя →, при наведенні повертається в червону ↘, текст теж червоніє.",
    cta: (
      <span className="flex items-center gap-[10px] font-bold text-blue transition-colors group-hover:text-red-dark">
        Weiterlesen {BLUE_ARROW}
      </span>
    ),
  },
  {
    title: "Контурна пігулка «Mehr erfahren»",
    note: "Контурна кнопка 50 px, як «Mehr erfahren» / «Kontakt aufnehmen» (рамка blue 40 %); при наведенні на картку — червона рамка, текст і ↘.",
    cta: (
      <span className={`${PILL} h-[50px] border border-blue/40 px-[24px] text-blue transition-colors group-hover:border-red-dark/40 group-hover:bg-red-dark/5 group-hover:text-red-dark`}>
        Weiterlesen {BLUE_ARROW}
      </span>
    ),
  },
  {
    title: "Червона пігулка",
    note: "Головна червона кнопка 50 px із внутрішньою тінню; ↗ при наведенні повертається в →, як у «Erstgespräch vereinbaren».",
    cta: (
      <span className={`${PILL} h-[50px] bg-red px-[25px] text-white shadow-button-inset transition-[background-color,box-shadow] group-hover:bg-red-dark group-hover:shadow-button-inset-hover`}>
        Weiterlesen {WHITE_ARROW}
      </span>
    ),
  },
  {
    title: "Синя пігулка",
    note: "Та сама пігулка, але синя (як стрілки слайдерів), при наведенні — червона. Менш крикливо, ніж червона на кожній картці.",
    cta: (
      <span className={`${PILL} h-[50px] bg-blue px-[25px] text-white shadow-button-inset transition-[background-color,box-shadow] group-hover:bg-red-dark group-hover:shadow-button-inset-hover`}>
        Weiterlesen {WHITE_ARROW}
      </span>
    ),
  },
  {
    title: "Текст + синій кружок",
    note: "Текст зліва, справа круглий синій кружок 52 px зі стрілкою (як кнопка LinkedIn у картках команди), між ними — на всю ширину.",
    cta: (
      <span className="flex w-full items-center justify-between font-bold text-blue transition-colors group-hover:text-red-dark">
        Weiterlesen
        <span className="grid size-[52px] place-items-center rounded-full bg-blue shadow-button-inset transition-[background-color,box-shadow] group-hover:bg-red-dark group-hover:shadow-button-inset-hover">
          {WHITE_ARROW}
        </span>
      </span>
    ),
  },
  {
    title: "Лише кружок справа",
    note: "Без тексту: контурний кружок 44 px зі стрілкою в правому нижньому куті. Найчистіше, картка сама — посилання.",
    cta: (
      <span className="ml-auto grid size-11 place-items-center rounded-full border border-blue/40 transition-colors group-hover:border-red-dark/40 group-hover:bg-red-dark/5">
        <span className="sr-only">Weiterlesen</span>
        {BLUE_ARROW}
      </span>
    ),
  },
  {
    title: "Лінія + текст і стрілка по краях",
    note: "Тонка лінія над кнопкою (як у картках команди), під нею «Weiterlesen» зліва і стрілка справа.",
    cta: (
      <span className="flex w-full items-center justify-between border-t border-dark/10 pt-5 font-bold text-blue transition-colors group-hover:text-red-dark">
        Weiterlesen {BLUE_ARROW}
      </span>
    ),
  },
  {
    title: "Стрілка-пігулка слайдера",
    note: "Текст зліва, справа синя пігулка 64×44, як стрілки «Spezialgebiete»; при наведенні червоніє, стрілка повертається.",
    cta: (
      <span className="flex w-full items-center justify-between font-bold text-blue transition-colors group-hover:text-red-dark">
        Weiterlesen
        <span className="flex h-[44px] w-[64px] items-center justify-center rounded-pill bg-blue shadow-button-inset transition-[background-color,box-shadow] group-hover:bg-red-dark group-hover:shadow-button-inset-hover">
          {WHITE_ARROW}
        </span>
      </span>
    ),
  },
  {
    title: "Підкреслення, що росте",
    note: "Текст зі стрілкою, під ним тонка лінія 20 px; при наведенні вона розтягується на всю ширину тексту і червоніє.",
    cta: (
      <span className="relative flex items-center gap-[10px] pb-[6px] font-bold text-blue transition-colors group-hover:text-red-dark">
        Weiterlesen {BLUE_ARROW}
        <span aria-hidden className="absolute bottom-0 left-0 h-px w-5 bg-current transition-[width] group-hover:w-full" />
      </span>
    ),
  },
  {
    title: "Квадратний тег, як у фільтрі",
    note: "Кнопка в стилі тегів фільтра і пагінації: blue 5 %, рамка blue 20 %, квадратні кути; при наведенні — червона.",
    cta: (
      <span className="flex items-center gap-[10px] border border-blue/20 bg-blue/5 px-[14px] py-[7px] text-[14px] leading-5 font-bold text-blue transition-[color,background-color,border-color] group-hover:border-red-dark/40 group-hover:bg-red-dark/5 group-hover:text-red-dark">
        Weiterlesen {BLUE_ARROW}
      </span>
    ),
  },
];

export default function CardButtonVariants({ articles }: { articles: Article[] }) {
  return (
    <>
      {VARIANTS.map((v, i) => (
        <section key={v.title} aria-labelledby={`b${i}`} className="flex flex-col gap-[30px] border-t border-dark/10 py-(--hg)">
          <header className="container-site flex flex-col gap-1">
            <h2 id={`b${i}`} className="text-[18px] leading-[24px] font-extrabold tracking-[-0.05em] text-blue 2xl:text-[20px] 2xl:leading-[26px]">
              Варіант {i + 1} — {v.title}
            </h2>
            <p className="text-[14px] leading-5 text-dark/60">{v.note}</p>
          </header>
          <ul className="container-site grid gap-[10px] md:grid-cols-2 xl:grid-cols-3">
            {articles.map((a) => (
              <li key={a.slug}>
                <Card article={a} cta={v.cta} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
