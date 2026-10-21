import type { ReactNode } from "react";
import CtaBanner from "@/components/CtaBanner";
import { PageHeader } from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import TocNav, { type TocItem } from "@/components/TocNav";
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
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  toc: TocItem[];
  children: ReactNode;
}) {
  return (
    <PageShell>
      <PageHeader eyebrow={eyebrow} title={title} intro={intro} />
      <div className="container-site grid gap-10 pb-[calc(var(--vs)*60px)] lg:grid-cols-[calc(var(--s)*300px)_minmax(0,1fr)] xl:gap-[60px] 2xl:gap-[100px]">
        <aside className="max-lg:hidden">
          {/* card surface like the text card (client's pick 4b), sticky under the fixed header */}
          <div className={`${CARD} sticky top-[110px] p-[30px]`}>
            <TocNav items={toc} />
          </div>
        </aside>
        <div className={`${CARD} p-[30px] md:p-10 2xl:p-[60px]`} data-reveal>
          <div className="prose-site max-w-[860px]">{children}</div>
        </div>
      </div>
      <CtaBanner
        title="Fragen? Wir sind für Sie da"
        text={
          <>
            Rufen Sie uns an oder schreiben Sie uns.
            <br />
            Wir melden uns innerhalb von 24&nbsp;Stunden.
          </>
        }
      />
    </PageShell>
  );
}
