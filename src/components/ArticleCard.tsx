import Image from "next/image";
import Link from "next/link";
import { ButtonArrow } from "@/components/Button";
import type { Article } from "@/lib/blog";
import { categoryLabel, formatDateShortFor } from "@/lib/blog-locale";
import type { Locale } from "@/lib/i18n";
import { articleFor } from "@/lib/routes";
import { CARD } from "@/lib/styles";

/** Blog teaser: photo, category · date, title, excerpt, "Weiterlesen". The whole card is the link. */
export default function ArticleCard({
  article,
  headingLevel = "h2",
  locale = "de",
}: {
  article: Article;
  headingLevel?: "h2" | "h3";
  locale?: Locale;
}) {
  const Heading = headingLevel;
  return (
    <Link href={articleFor(locale, article.slug)} className={`${CARD} group flex h-full flex-col`}>
      {/* the team photos' entrance (curtain); the hover zoom sits on a wrapper — a transition on the <img> itself would
          override the curtain's slow settle */}
      <span className="relative block aspect-[16/10] overflow-hidden" data-reveal="curtain">
        <span className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
          <Image src={article.image.src} alt="" fill sizes="(min-width: 1280px) 460px, (min-width: 768px) 50vw, 100vw" className="object-cover" />
        </span>
      </span>
      {/* texts on top (10 apart), the button at the bottom of the card, at least 20 below the excerpt */}
      <span className="flex flex-1 flex-col justify-between gap-5 p-[30px] max-md:p-5">
        <span className="flex flex-col gap-[10px]">
          <span className="flex flex-wrap items-center gap-x-[10px] text-label font-bold text-blue uppercase">
            {categoryLabel(locale, article.category)}
            <span aria-hidden className="h-px w-3 bg-current opacity-40" />
            <time dateTime={article.date} className="font-normal text-dark/60 normal-case tracking-normal">
              {formatDateShortFor(locale, article.date)}
            </time>
          </span>
          <Heading className="text-[18px] leading-[24px] font-extrabold tracking-[-0.05em] transition-colors group-hover:text-blue 2xl:text-[20px] 2xl:leading-[26px]">
            {article.title}
          </Heading>
          {/* at most 3 lines, then … */}
          <span className="line-clamp-3 leading-[26px] tracking-[-0.03em] text-dark/60">{article.excerpt}</span>
        </span>
        {/* client's pick (variant 7 of the card button test): a line as in the team cards, "Weiterlesen" left, the outline
            buttons' arrow right (blue → turns into a red-dark ↘ on card hover) */}
        <span className="flex items-center justify-between border-t border-dark/10 pt-5 font-bold text-blue transition-colors group-hover:text-red-dark">
          {locale === "en" ? "Read more" : "Weiterlesen"}
          <ButtonArrow variant="outline" />
        </span>
      </span>
    </Link>
  );
}

/** Featured (newest) article of the archive: photo and text side by side from lg. */
export function ArticleFeature({ article, locale = "de" }: { article: Article; locale?: Locale }) {
  return (
    <Link href={articleFor(locale, article.slug)} className="group grid lg:grid-cols-2">
      {/* the team photos' cut corner (Team.tsx), mirrored to the top left: a 120 × 120 diagonal cut (90 on phones) shows a
          blue plate set 20 in from the photo edges (15 on phones) */}
      <span className="relative block aspect-[16/10] [--cut:90px] [--plate:15px] md:[--cut:120px] md:[--plate:20px] lg:aspect-auto lg:min-h-[calc(var(--s)*440px)]">
        <span aria-hidden className="absolute inset-(--plate) bg-blue" />
        <span
          className="absolute inset-0 overflow-hidden [clip-path:polygon(var(--cut)_0,100%_0,100%_100%,0_100%,0_var(--cut))]"
          data-reveal="curtain"
        >
          <span className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
            <Image src={article.image.src} alt="" fill priority sizes="(min-width: 1024px) 710px, 100vw" className="object-cover" />
          </span>
        </span>
      </span>
      {/* card surface (white, stroke, shadow) only behind the text; the photo stands on the page */}
      <span className={`${CARD} flex flex-col justify-between gap-5 p-[30px] md:p-10 2xl:p-[60px]`}>
        <span className="flex flex-col gap-5">
          <span className="flex flex-wrap items-center gap-x-[10px] text-label font-bold text-blue uppercase">
            {categoryLabel(locale, article.category)}
            <span aria-hidden className="h-px w-3 bg-current opacity-40" />
            <time dateTime={article.date} className="font-normal tracking-normal text-dark/60 normal-case">
              {formatDateShortFor(locale, article.date)} · {article.readingTime} {locale === "en" ? "min read" : "Min. Lesezeit"}
            </time>
          </span>
          <h2 className="font-display text-h3-lg font-bold uppercase transition-colors group-hover:text-blue">{article.title}</h2>
          <span className="text-lead tracking-[-0.03em] text-dark/70 max-xl:text-[16px] max-xl:leading-[26px]">{article.excerpt}</span>
        </span>
        {/* as in ArticleCard: line, text left, the outline buttons' arrow right — at the bottom of the card, the texts at the top */}
        <span className="flex items-center justify-between border-t border-dark/10 pt-5 font-bold text-blue transition-colors group-hover:text-red-dark">
          {locale === "en" ? "Read article" : "Artikel lesen"}
          <ButtonArrow variant="outline" />
        </span>
      </span>
    </Link>
  );
}
