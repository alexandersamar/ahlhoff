import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { MILESTONES } from "@/components/About";
import type { Milestone } from "@/components/AboutHistory";

/* TEST PAGE (not linked, noindex): 10 layouts for the Über uns history card (zigzag). Delete when done. */
export const metadata: Metadata = { title: "Test – Zeitleiste Karte", robots: { index: false, follow: false } };

const GLASS =
  "border bg-blue-light-new/5 bg-origin-border backdrop-blur-glass [border-image:linear-gradient(to_right,color-mix(in_srgb,var(--color-blue-light-new)_40%,transparent),color-mix(in_srgb,var(--color-blue-light-new)_0%,transparent)_50%,color-mix(in_srgb,var(--color-blue-light-new)_40%,transparent))_1]";
const YEAR = "font-bold tracking-[-0.05em] text-blue-light-new";
const TITLE = "font-display font-semibold tracking-[-0.05em] text-white uppercase";
const TEXT = "font-light tracking-[-0.03em] text-white/60";

const Photo = ({ src, size, square }: { src: string; size: string; square?: boolean }) => (
  <span className={`relative block ${size} shrink-0 overflow-hidden ${square ? "" : "rounded-full border border-blue-light-new"}`}>
    <Image src={src} alt="" fill sizes="300px" className="object-cover" />
  </span>
);

type V = { title: string; note: string; card: (m: Milestone) => ReactNode };
const VARIANTS: V[] = [
  {
    title: "Зараз: фото 120, праворуч рік → 20 → заголовок 34/40 → 10 → текст",
    note: "Для порівняння. На вузьких картках заголовок і текст тиснуться в колонку праворуч від фото.",
    card: (m) => (
      <div className={`${GLASS} flex items-start gap-5 p-[29px]`}>
        <Photo src={m.image} size="size-[120px]" />
        <div className="flex min-w-0 flex-col gap-5">
          <span className={`${YEAR} text-[50px] leading-[50px]`}>{m.year}</span>
          <div className="flex flex-col gap-[10px]">
            <h3 className={`${TITLE} text-[34px] leading-[40px]`}>{m.label}</h3>
            <p className={`${TEXT} text-[18px] leading-[26px]`}>{m.text}</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    title: "Фото + рік поруч, заголовок і текст на всю ширину",
    note: "Угорі фото 80 і великий рік поруч; заголовок 34/40 і текст під ними на всю ширину картки — текст не тиснеться.",
    card: (m) => (
      <div className={`${GLASS} flex flex-col gap-5 p-[29px]`}>
        <div className="flex items-center gap-5">
          <Photo src={m.image} size="size-20" />
          <span className={`${YEAR} text-[50px] leading-[50px]`}>{m.year}</span>
        </div>
        <div className="flex flex-col gap-[10px]">
          <h3 className={`${TITLE} text-[34px] leading-[40px]`}>{m.label}</h3>
          <p className={`${TEXT} text-[18px] leading-[26px]`}>{m.text}</p>
        </div>
      </div>
    ),
  },
  {
    title: "Широке фото зверху",
    note: "Фото на всю ширину картки (16:9), під ним рік, заголовок, текст. Найбільше «живе», картка вища.",
    card: (m) => (
      <div className={`${GLASS} flex flex-col`}>
        <Photo src={m.image} size="aspect-[16/9] w-full" square />
        <div className="flex flex-col gap-[10px] p-[29px]">
          <span className={`${YEAR} text-[40px] leading-[40px]`}>{m.year}</span>
          <h3 className={`${TITLE} text-[34px] leading-[40px]`}>{m.label}</h3>
          <p className={`${TEXT} text-[18px] leading-[26px]`}>{m.text}</p>
        </div>
      </div>
    ),
  },
  {
    title: "Рік великим над усім, фото праворуч",
    note: "Рік 60/60 угорі зліва, кругле фото 100 у правому верхньому куті; нижче заголовок і текст.",
    card: (m) => (
      <div className={`${GLASS} flex flex-col gap-5 p-[29px]`}>
        <div className="flex items-start justify-between gap-5">
          <span className={`${YEAR} text-[60px] leading-[60px]`}>{m.year}</span>
          <Photo src={m.image} size="size-[100px]" />
        </div>
        <div className="flex flex-col gap-[10px]">
          <h3 className={`${TITLE} text-[34px] leading-[40px]`}>{m.label}</h3>
          <p className={`${TEXT} text-[18px] leading-[26px]`}>{m.text}</p>
        </div>
      </div>
    ),
  },
  {
    title: "Без фото, компактно",
    note: "Рік 40 → 10 → заголовок 34/40 → 10 → текст. Найлегше, найкоротша картка.",
    card: (m) => (
      <div className={`${GLASS} flex flex-col gap-[10px] p-[29px]`}>
        <span className={`${YEAR} text-[40px] leading-[40px]`}>{m.year}</span>
        <h3 className={`${TITLE} text-[34px] leading-[40px]`}>{m.label}</h3>
        <p className={`${TEXT} text-[18px] leading-[26px]`}>{m.text}</p>
      </div>
    ),
  },
  {
    title: "Фото збоку на всю висоту",
    note: "Прямокутне фото зліва на всю висоту картки (ширина 35 %), праворуч рік, заголовок, текст.",
    card: (m) => (
      <div className={`${GLASS} grid grid-cols-[35%_minmax(0,1fr)]`}>
        <Photo src={m.image} size="h-full min-h-[200px] w-full" square />
        <div className="flex flex-col gap-[10px] p-[29px]">
          <span className={`${YEAR} text-[40px] leading-[40px]`}>{m.year}</span>
          <h3 className={`${TITLE} text-[30px] leading-[34px]`}>{m.label}</h3>
          <p className={`${TEXT} text-[16px] leading-[24px]`}>{m.text}</p>
        </div>
      </div>
    ),
  },
  {
    title: "Рік як мітка на рамці",
    note: "Рік у синій плашці, що сидить на верхньому краї картки; всередині фото 80 і заголовок поруч, текст нижче.",
    card: (m) => (
      <div className={`${GLASS} relative mt-5 flex flex-col gap-5 p-[29px] pt-10`}>
        <span className="absolute -top-5 left-[29px] bg-blue-light-new px-4 py-1 text-[24px] leading-[32px] font-bold tracking-[-0.05em] text-white shadow-button-inset">{m.year}</span>
        <div className="flex items-center gap-5">
          <Photo src={m.image} size="size-20" />
          <h3 className={`${TITLE} text-[34px] leading-[40px]`}>{m.label}</h3>
        </div>
        <p className={`${TEXT} text-[18px] leading-[26px]`}>{m.text}</p>
      </div>
    ),
  },
  {
    title: "Рік і заголовок одним рядком",
    note: "Фото 100 зліва; праворуч «1981 — Gründung in Berlin» одним заголовком 34/40 (рік світло-синій), текст під ним.",
    card: (m) => (
      <div className={`${GLASS} flex items-center gap-5 p-[29px]`}>
        <Photo src={m.image} size="size-[100px]" />
        <div className="flex min-w-0 flex-col gap-[10px]">
          <h3 className={`${TITLE} text-[34px] leading-[40px]`}>
            <span className="text-blue-light-new">{m.year}</span> — {m.label}
          </h3>
          <p className={`${TEXT} text-[18px] leading-[26px]`}>{m.text}</p>
        </div>
      </div>
    ),
  },
  {
    title: "Великий рік фоном",
    note: "Рік 120 px напівпрозорим фоном у правому куті картки; поверх — фото 80, заголовок, текст.",
    card: (m) => (
      <div className={`${GLASS} relative flex flex-col gap-5 overflow-hidden p-[29px]`}>
        <span aria-hidden className={`${YEAR} pointer-events-none absolute -right-2 -bottom-6 text-[120px] leading-none opacity-15`}>{m.year}</span>
        <Photo src={m.image} size="size-20" />
        <div className="relative flex flex-col gap-[10px]">
          <h3 className={`${TITLE} text-[34px] leading-[40px]`}>{m.label}</h3>
          <p className={`${TEXT} text-[18px] leading-[26px]`}>{m.text}</p>
        </div>
      </div>
    ),
  },
  {
    title: "Як у слайдері головної",
    note: "Копія картки слайдера історії: фото 120, праворуч «01 / 05», «1981 — Gründung in Berlin» (40/40) і текст 18/26.",
    card: (m) => {
      const i = MILESTONES.indexOf(m);
      return (
        <div className={`${GLASS} flex items-center gap-[30px] p-[29px]`}>
          <Photo src={m.image} size="size-[120px]" />
          <div className="flex min-w-0 flex-col gap-[15px]">
            <span className="text-label font-bold text-blue-light-new">
              {String(i + 1).padStart(2, "0")} / {String(MILESTONES.length).padStart(2, "0")}
            </span>
            <h3 className={`${TITLE} text-[34px] leading-[40px]`}>
              {m.year} — {m.label}
            </h3>
            <p className={`${TEXT} text-[18px] leading-[26px]`}>{m.text}</p>
          </div>
        </div>
      );
    },
  },
];

export default function ZeitleisteKartePage() {
  const sample = [MILESTONES[0], MILESTONES[1]];
  return (
    <main className="subpage flex flex-col">
      <div className="container-site flex flex-col gap-[10px] pt-[110px] pb-(--hg) md:pt-[140px] lg:pt-[190px] 2xl:pt-[210px]">
        <h1 className="font-display text-h2 font-bold uppercase">
          Тест: <span className="text-blue">картка таймлайну</span>
        </h1>
        <p className="max-w-[860px] text-lead text-dark/80 max-xl:text-[16px] max-xl:leading-[24px]">
          10 варіантів картки для таймлайну на Über uns. У кожному — дві картки по обидва боки центральної лінії, як на сторінці (ширина картки = половина
          мінус 40).
        </p>
      </div>
      <div className="flex flex-col gap-(--hg) bg-dark py-(--hg)">
        {VARIANTS.map((v, k) => (
          <section key={v.title} aria-label={v.title} className="container-site flex flex-col gap-5">
            <div className="flex flex-col gap-1">
              <h2 className="text-[18px] leading-[24px] font-extrabold tracking-[-0.05em] text-blue-light-new 2xl:text-[20px] 2xl:leading-[26px]">
                K{k + 1} — {v.title}
              </h2>
              <p className="text-[14px] leading-5 text-white/60">{v.note}</p>
            </div>
            <ol className="relative flex flex-col gap-[30px] md:before:absolute md:before:top-0 md:before:bottom-0 md:before:left-1/2 md:before:w-px md:before:bg-blue-light-new/60">
              {sample.map((m, i) => (
                <li key={m.year} className={`relative md:w-[calc(50%-40px)] ${i % 2 ? "md:ml-auto" : ""}`}>
                  <span aria-hidden className={`absolute top-[29px] grid size-[30px] place-items-center rounded-full bg-blue-light-new/20 max-md:hidden ${i % 2 ? "-left-[55px]" : "-right-[55px]"}`}>
                    <span className="size-5 rounded-full bg-blue-light-new" />
                  </span>
                  {v.card(m)}
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </main>
  );
}
