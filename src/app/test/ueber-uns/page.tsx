import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { MILESTONES, STATS } from "@/components/About";
import Button from "@/components/Button";
import CornerFrame from "@/components/CornerFrame";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import Prose from "@/components/Prose";
import SectionHeading from "@/components/SectionHeading";
import { CARD, HERO_BUTTON, HERO_BUTTON_OUTLINE } from "@/lib/styles";

/* TEST PAGE (not linked, noindex): proposals for the Über uns page, one block per point of the review. Delete when done. */
export const metadata: Metadata = { title: "Test – Über uns", robots: { index: false, follow: false } };

/* ---------- layout helpers ---------- */
function Point({ n, title, note, children }: { n: number; title: string; note: ReactNode; children: ReactNode }) {
  return (
    <section aria-label={title} className="flex flex-col gap-(--hg) border-t-4 border-blue pt-(--hg) pb-[calc(var(--vs)*120px)]">
      <header className="container-site flex flex-col gap-[10px]">
        <p className="text-label font-bold text-blue uppercase">Пункт {n}</p>
        <h2 className="font-display text-h3-lg font-bold uppercase">{title}</h2>
        <div className="max-w-[860px] text-[16px] leading-[24px] text-dark/70">{note}</div>
      </header>
      {children}
    </section>
  );
}
function Variant({ label, note, children }: { label: string; note: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-5">
      <div className="container-site flex flex-col gap-1">
        <h3 className="text-[18px] leading-[24px] font-extrabold tracking-[-0.05em] text-blue 2xl:text-[20px] 2xl:leading-[26px]">{label}</h3>
        <p className="text-[14px] leading-5 text-dark/60">{note}</p>
      </div>
      {children}
    </div>
  );
}

/* ---------- 1. timeline ---------- */
function TimelineVertical() {
  return (
    <ol className="container-site relative flex flex-col gap-10 before:absolute before:top-2 before:bottom-2 before:left-[calc(20px+7px)] before:w-px before:bg-blue/30 md:before:left-1/2">
      {MILESTONES.map((m, i) => (
        <li key={m.year} className={`relative grid items-center gap-5 pl-[60px] md:grid-cols-2 md:gap-[60px] md:pl-0 ${i % 2 ? "" : ""}`}>
          <span aria-hidden className="absolute top-2 left-[20px] size-[15px] rounded-full border-4 border-light bg-blue md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2" />
          <div className={`relative aspect-[3/2] overflow-hidden ${i % 2 ? "md:order-2" : ""}`}>
            <Image src={m.image} alt="" fill sizes="560px" className="object-cover" />
          </div>
          <div className={`flex flex-col gap-[10px] ${i % 2 ? "md:order-1 md:text-right" : ""}`}>
            <span className="font-display text-[56px] leading-[56px] font-bold text-blue">{m.year}</span>
            <span className="text-[18px] leading-[24px] font-extrabold tracking-[-0.05em] 2xl:text-[20px] 2xl:leading-[26px]">{m.label}</span>
            <span className="leading-[26px] tracking-[-0.03em] text-dark/60">{m.text}</span>
          </div>
        </li>
      ))}
    </ol>
  );
}
function TimelineRow() {
  return (
    <ol className="container-site grid gap-[10px] md:grid-cols-3 xl:grid-cols-5">
      {MILESTONES.map((m) => (
        <li key={m.year} className={`${CARD} flex flex-col`}>
          <span className="relative block aspect-[3/2] overflow-hidden">
            <Image src={m.image} alt="" fill sizes="300px" className="object-cover" />
          </span>
          <span className="flex flex-col gap-[10px] p-5">
            <span className="font-display text-[40px] leading-[40px] font-bold text-blue">{m.year}</span>
            <span className="font-extrabold tracking-[-0.05em]">{m.label}</span>
            <span className="text-[14px] leading-[22px] tracking-[-0.03em] text-dark/60">{m.text}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}
function TimelineDark() {
  return (
    <div className="bg-dark py-(--hg) text-white">
      <ol className="container-site grid gap-10 border-t border-white/20 pt-10 md:grid-cols-5 md:gap-5">
        {MILESTONES.map((m) => (
          <li key={m.year} className="relative flex flex-col gap-[10px]">
            <span aria-hidden className="absolute -top-[48px] left-0 size-[15px] rounded-full border-4 border-dark bg-blue-light-new" />
            <span className="font-display text-[48px] leading-[48px] font-bold text-blue-light-new">{m.year}</span>
            <span className="font-extrabold tracking-[-0.05em]">{m.label}</span>
            <span className="text-[14px] leading-[22px] text-white/60">{m.text}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ---------- 3. numbers ---------- */
function Stats({ items }: { items: { value: string; label: string }[] }) {
  return (
    <ul className="container-site grid gap-[10px] md:grid-cols-2 xl:grid-cols-4">
      {items.map((s) => (
        <li key={s.label} className={`${CARD} flex flex-col items-center gap-2 p-[30px] text-center`}>
          <span className="font-display text-[56px] leading-[56px] font-bold text-blue">{s.value}</span>
          <span className="leading-[22px] text-dark/60">{s.label}</span>
        </li>
      ))}
    </ul>
  );
}

/* ---------- 4. voice ---------- */
const PERSONAL = (
  <>
    <p>
      Mein Vater, Dr. Hans-Jürgen Ahlhoff, hat die Kanzlei 1981 in Berlin-Charlottenburg gegründet. Heute führe ich sie gemeinsam mit Dr. Lars
      Hemling — mit demselben Anspruch: Steuerberatung, die nicht bei der Pflicht stehen bleibt, sondern vorausdenkt.
    </p>
    <p>
      Unsere Mandanten sind Unternehmer, Gesellschafter und Familien, die eine Beratung auf Augenhöhe suchen. Wir kennen ihre Zahlen, ihre Pläne
      und ihre Fragen — und sind da, bevor aus einer Frage ein Problem wird.
    </p>
  </>
);
const WIR = (
  <>
    <p>
      Dr. Hans-Jürgen Ahlhoff hat die Kanzlei 1981 in Berlin-Charlottenburg gegründet. Heute führen Karsten Ahlhoff und Dr. Lars Hemling sie
      gemeinsam — mit demselben Anspruch: Steuerberatung, die nicht bei der Pflicht stehen bleibt, sondern vorausdenkt.
    </p>
    <p>
      Unsere Mandanten sind Unternehmer, Gesellschafter und Familien, die eine Beratung auf Augenhöhe suchen. Wir kennen ihre Zahlen, ihre Pläne
      und ihre Fragen — und sind da, bevor aus einer Frage ein Problem wird.
    </p>
  </>
);
function Intro({ eyebrow, title, text, photo, sign }: { eyebrow: string; title: ReactNode; text: ReactNode; photo: string; sign?: boolean }) {
  return (
    <div className="container-site grid items-center gap-10 lg:grid-cols-[calc(var(--s)*460px)_minmax(0,1fr)] xl:gap-[60px]">
      <div className="relative mx-auto aspect-[460/520] w-full max-w-[400px] lg:max-w-none">
        <CornerFrame className="absolute inset-0" />
        <div className="absolute inset-5 overflow-hidden">
          <Image src={photo} alt="" fill sizes="460px" className="object-cover object-top" />
        </div>
      </div>
      <div className="flex flex-col gap-[30px]">
        <SectionHeading id={`intro-${eyebrow}`} eyebrow={eyebrow} align="lg-left" title={title} />
        <Prose>{text}</Prose>
        {sign && (
          <div className="flex items-center gap-4 border-t border-dark/10 pt-5">
            <span className="font-display text-[34px] leading-none font-bold text-blue italic">K. Ahlhoff</span>
            <span className="flex flex-col gap-1">
              <span className="font-bold">Karsten Ahlhoff</span>
              <span className="text-[13px] leading-[18px] text-dark/60">Geschäftsführer &amp; Steuerberater</span>
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- 5. missing ---------- */
const GALLERY = [
  { src: "/images/hero/office.jpg", alt: "Karsten Ahlhoff und Dr. Lars Hemling in der Kanzlei" },
  { src: "/images/team/karsten-ahlhoff.jpg", alt: "Karsten Ahlhoff am Schreibtisch" },
  { src: "/images/team/lars-hemling.jpg", alt: "Dr. Lars Hemling am Schreibtisch" },
  { src: "/images/team/hans-juergen-ahlhoff.jpg", alt: "Dr. Hans-Jürgen Ahlhoff" },
];
const TRUST = [
  { title: "Steuerberaterkammer Berlin", text: "Mitglied der Steuerberaterkammer Berlin — Berufsrecht nach StBerG" },
  { title: "DATEV-Mitglied", text: "Digitale Buchhaltung mit DATEV Unternehmen online" },
  { title: "Steuerberatungsgesellschaft", text: "Anerkannt seit 1981, HRB 10855, Amtsgericht Charlottenburg" },
  { title: "Vier Sprachen", text: "Beratung auf Deutsch, Englisch, Türkisch und Chinesisch" },
];

export default function UeberUnsIdeenPage() {
  return (
    <PageShell>
      <div className="container-site flex flex-col gap-[10px] pt-[110px] pb-(--hg) md:pt-[140px] lg:pt-[190px] 2xl:pt-[210px]">
        <h1 className="font-display text-h2 font-bold uppercase">
          Тест: <span className="text-blue">ідеї для Über uns</span>
        </h1>
        <p className="max-w-[860px] text-lead text-dark/80 max-xl:text-[16px] max-xl:leading-[24px]">
          П&apos;ять пунктів з огляду сторінки, до кожного — кілька варіантів. Тексти — німецькою, як на сайті; позначки «⚠» — дані, які має
          підтвердити фірма.
        </p>
      </div>

      <Point
        n={1}
        title="Таймлайн інакше, ніж на головній"
        note="Зараз на Über uns стоїть той самий темний слайдер історії, що й на головній. Тут — три способи показати всі 5 етапів одразу, без перегортання."
      >
        <Variant label="1A — вертикальна лінія, фото й текст по черзі" note="Класичний таймлайн «зигзагом»: читається як історія, найбільше місця для фото й тексту.">
          <TimelineVertical />
        </Variant>
        <Variant label="1B — п'ять карток у ряд" note="Компактно: всі етапи видно одним поглядом, у стилі карток сайту.">
          <TimelineRow />
        </Variant>
        <Variant label="1C — темна смуга з лінією, без фото" note="Як рядок років на головній, але всі тексти відкриті; найкоротший варіант.">
          <TimelineDark />
        </Variant>
      </Point>

      <Point
        n={2}
        title="Власне фото на першому екрані"
        note="Зараз на першому екрані стокове фото (те саме, що на слайді «Einbringung»). На сторінці «про нас» доречніші справжні люди фірми — ці фото вже є на сайті."
      >
        {[
          { label: "2A — Karsten Ahlhoff і Dr. Lars Hemling в офісі", note: "Фото з першого екрана головної (hero/office.jpg). Найсильніше: обидва керівники.", src: "/images/hero/office.jpg", pos: "object-[50%_30%]" },
          { label: "2B — Karsten Ahlhoff за столом", note: "Портрет із команди; тепліше, але тоді блок «Persönlich vorgestellt» нижче варто взяти з іншим фото.", src: "/images/team/karsten-ahlhoff.jpg", pos: "" },
          { label: "2C — засновник Dr. Hans-Jürgen Ahlhoff", note: "Підкреслює «Seit 1981» і родинну історію.", src: "/images/team/hans-juergen-ahlhoff.jpg", pos: "" },
        ].map((v) => (
          <Variant key={v.label} label={v.label} note={v.note}>
            <PageHero
              eyebrow="Über uns"
              title={
                <>
                  Seit 1981 <span className="text-blue">an Ihrer Seite</span>
                </>
              }
              intro="Die Dr. Ahlhoff GmbH ist eine mittelständische Steuerberatungsgesellschaft in Berlin-Charlottenburg. Gegründet von Dr. Hans-Jürgen Ahlhoff, beraten wir heute Unternehmen, Freiberufler und Privatpersonen in ganz Deutschland."
              image={{ src: v.src, alt: "" }}
              actions={
                <>
                  <Button href="#" className={HERO_BUTTON}>
                    Erstgespräch vereinbaren
                  </Button>
                  <Button href="#" variant="outline" className={HERO_BUTTON_OUTLINE}>
                    Unser Team
                  </Button>
                </>
              }
            />
          </Variant>
        ))}
      </Point>

      <Point
        n={3}
        title="Цифри, що не суперечать одна одній"
        note={
          <>
            Зараз на сайті: таймлайн «2023 — <b>Über 500 Mandanten</b> … Team aus <b>40</b> Steuerexperten», цифри «<b>400+</b> Mandanten», «<b>7</b>{" "}
            qualifizierte Mitarbeiter», «<b>45+</b> Jahre», а в цінностях «seit über <b>40</b> Jahren». ⚠ Справжні значення має дати фірма — нижче
            варіанти, як це узгодити.
          </>
        }
      >
        <Variant label="Зараз" note="Чотири картки цифр з блоку на головній.">
          <Stats items={STATS} />
        </Variant>
        <Variant label="3A — точні цифри (якщо 400+ і 7 правильні)" note="Таймлайн 2023 переписати на «Über 400 Mandanten», «40 Steuerexperten» прибрати; «seit über 40 Jahren» → «seit 45 Jahren».">
          <Stats items={[{ value: "45", label: "Jahre seit der Gründung 1981" }, { value: "400+", label: "Mandanten" }, { value: "7", label: "qualifizierte Mitarbeiter" }, { value: "1", label: "direkter Ansprechpartner" }]} />
        </Variant>
        <Variant label="3B — цифри, які не застарівають" note="Без кількості клієнтів і років, які щороку треба оновлювати: рік заснування, мови, місто, формат.">
          <Stats items={[{ value: "1981", label: "gegründet in Berlin" }, { value: "4", label: "Beratungssprachen" }, { value: "100 %", label: "digital mit DATEV" }, { value: "1", label: "direkter Ansprechpartner" }]} />
        </Variant>
      </Point>

      <Point
        n={4}
        title="Чий голос у блоці «Persönlich vorgestellt»"
        note="Текст написаний від першої особи («Mein Vater…»), а решта сайту — від «wir». Два способи зробити це послідовним."
      >
        <Variant label="4A — особисте звернення, явно підписане" note="Залишаємо «я», але заголовок і підпис одразу кажуть, хто говорить.">
          <Intro
            eyebrow="Ein persönliches Wort"
            title={
              <>
                Willkommen <span className="text-blue">in unserer Kanzlei</span>
              </>
            }
            text={PERSONAL}
            photo="/images/team/karsten-ahlhoff.jpg"
            sign
          />
        </Variant>
        <Variant label="4B — від імені фірми («wir»)" note="Той самий зміст, але в третій особі, як решта сайту; цитата Karsten Ahlhoff лишається окремо.">
          <Intro
            eyebrow="Persönlich vorgestellt"
            title={
              <>
                Eine Kanzlei, <span className="text-blue">zwei Generationen</span>
              </>
            }
            text={WIR}
            photo="/images/hero/office.jpg"
          />
        </Variant>
      </Point>

      <Point n={5} title="Чого бракує" note="Три блоки, яких зараз немає на сторінці.">
        <Variant label="5A — фото з офісу" note="Галерея з наявних власних фото. Краще доповнити справжніми фото офісу й команди за роботою (зробить фотограф).">
          <ul className="container-site grid gap-[10px] md:grid-cols-2 xl:grid-cols-4">
            {GALLERY.map((g) => (
              <li key={g.src} className="relative aspect-[4/5] overflow-hidden">
                <Image src={g.src} alt={g.alt} fill sizes="340px" className="object-cover object-top" />
              </li>
            ))}
          </ul>
        </Variant>
        <Variant label="5B — довіра: членства й факти" note="⚠ Лише те, що фірма підтвердить (членство в Kammer, DATEV-Mitglied тощо). Логотипи DATEV/Kammer — тільки з дозволу, тому тут текстом.">
          <ul className="container-site grid gap-[10px] md:grid-cols-2 xl:grid-cols-4">
            {TRUST.map((t) => (
              <li key={t.title} className="flex flex-col gap-[10px] border border-blue/20 bg-blue/5 p-[29px] backdrop-blur-glass">
                <span className="flex size-10 items-center justify-center rounded-full bg-blue text-white shadow-button-inset">✓</span>
                <span className="font-extrabold tracking-[-0.05em]">{t.title}</span>
                <span className="text-[14px] leading-[22px] text-dark/60">{t.text}</span>
              </li>
            ))}
          </ul>
        </Variant>
        <Variant label="5C — історія від засновника" note="⚠ Текст-чернетка: його мав би підтвердити або написати Dr. Hans-Jürgen Ahlhoff.">
          <div className="container-site grid items-center gap-10 bg-dark p-[30px] text-white md:p-10 lg:grid-cols-[280px_minmax(0,1fr)] xl:p-[60px]">
            <div className="relative mx-auto aspect-square w-full max-w-[280px] overflow-hidden rounded-full border border-white/40">
              <Image src="/images/team/hans-juergen-ahlhoff.jpg" alt="Dr. Hans-Jürgen Ahlhoff" fill sizes="280px" className="object-cover object-top" />
            </div>
            <figure className="flex flex-col gap-5">
              <p className="text-label font-bold text-white/60 uppercase">Der Gründer erzählt</p>
              <blockquote className="text-[20px] leading-[30px] font-light italic 2xl:text-[22px] 2xl:leading-[32px]">
                „Als ich die Kanzlei 1981 in Charlottenburg eröffnet habe, hatte ich einen Schreibtisch, eine Schreibmaschine und drei Mandanten. Was
                geblieben ist: Wir nehmen uns Zeit für jeden einzelnen.“
              </blockquote>
              <figcaption className="flex flex-col gap-1">
                <span className="font-bold">Dr. Hans-Jürgen Ahlhoff</span>
                <span className="text-[13px] leading-[18px] text-white/60">Gründer, heute Senior Advisor</span>
              </figcaption>
            </figure>
          </div>
        </Variant>
      </Point>
    </PageShell>
  );
}
