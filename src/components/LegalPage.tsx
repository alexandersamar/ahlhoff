import type { ReactNode } from "react";
import CtaBanner from "@/components/CtaBanner";
import { PageHeader } from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import Prose from "@/components/Prose";
import TocNav, { type TocItem } from "@/components/TocNav";
import type { Locale } from "@/lib/i18n";
import { revealDelay } from "@/lib/reveal";
import { CARD } from "@/lib/styles";

/**
 * Long text page (Datenschutz): compact title, then a sticky table of contents (from lg) next to the text in the
 * site's prose style on a card surface; closing CTA.
 */
export default function LegalPage({
  eyebrow,
  title,
  intro,
  toc,
  children,
  locale = "de",
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  toc: TocItem[];
  children: ReactNode;
  locale?: Locale;
}) {
  const en = locale === "en";
  return (
    <PageShell locale={locale}>
      <PageHeader eyebrow={eyebrow} title={title} intro={intro} />
      <div className="container-site grid gap-[10px] pb-[calc(var(--vs)*60px)] lg:grid-cols-[280px_minmax(0,1fr)] 2xl:grid-cols-[320px_minmax(0,1fr)]">
        {/* sticky under the fixed header (on the aside, like the article sidebar, so the reveal transform stays on the card) */}
        <aside className="sticky top-[110px] self-start max-lg:hidden">
          {/* card surface like the text card (client's pick 4b); drives in from the left first, the text card follows */}
          <div className={`${CARD} p-[30px]`} data-reveal="left">
            <TocNav items={toc} title={en ? "Contents" : undefined} />
          </div>
        </aside>
        <div className={`${CARD} p-[30px] md:p-10 2xl:p-[60px]`} data-reveal style={revealDelay(150)}>
          {/* H3 → text 10 (client's pick) */}
          <Prose className="max-w-[860px]" tightH3>
            {children}
          </Prose>
        </div>
      </div>
      <CtaBanner
        locale={locale}
        title={en ? "Questions? We’re here for you" : "Fragen? Wir sind für Sie da"}
        text={
          en ? (
            <>
              Give us a call or send us a message.
              <br />
              We will get back to you within 24&nbsp;hours.
            </>
          ) : (
            <>
              Rufen Sie uns an oder schreiben Sie uns.
              <br />
              Wir melden uns innerhalb von 24&nbsp;Stunden.
            </>
          )
        }
      />
    </PageShell>
  );
}
