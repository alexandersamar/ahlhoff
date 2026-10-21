import type { ReactNode } from "react";
import CtaBanner from "@/components/CtaBanner";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import { ROUTES, type PageLink } from "@/lib/routes";

/** Text page (Impressum, Datenschutz): compact hero + long-form text in the site's prose style. */
export default function LegalPage({
  crumb,
  eyebrow,
  title,
  intro,
  children,
}: {
  crumb: PageLink;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
}) {
  return (
    <PageShell>
      <PageHero crumbs={[{ label: "Startseite", href: ROUTES.home }, crumb]} eyebrow={eyebrow} title={title} intro={intro} />
      <section className="py-[calc(var(--vs)*120px)]">
        <div className="container-site">
          <div className="prose-site max-w-[900px]">{children}</div>
        </div>
      </section>
      <CtaBanner title="Fragen? Wir sind für Sie da" text="Rufen Sie uns an oder schreiben Sie uns — wir melden uns innerhalb von 24 Stunden." />
    </PageShell>
  );
}
