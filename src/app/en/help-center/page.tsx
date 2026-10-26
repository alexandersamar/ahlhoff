import type { Metadata } from "next";
import HelpCenterFrame from "@/components/HelpCenterFrame";
import { PageHeader } from "@/components/PageHero";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Help centre – Dr. Ahlhoff GmbH Tax Advisers Berlin",
  description: "Guides and answers on DATEV, receipts, payroll and e-invoicing — the help centre for clients of Dr. Ahlhoff GmbH.",
  alternates: { canonical: "/en/help-center/", languages: { de: "/hilfecenter/", en: "/en/help-center/" } },
};

/** English help centre page: the same fragdeinekanzlei.de iframe (the provider's content is German). */
export default function HelpCenterPageEn() {
  return (
    <PageShell locale="en">
      <PageHeader
        eyebrow="Help centre"
        title={
          <>
            Answers for <span className="text-blue">our clients</span>
          </>
        }
        intro="Guides and answers on DATEV, receipts, payroll and e-invoicing — available at any time. The help centre content is in German."
      />
      <section aria-label="Help centre" className="pb-[calc(var(--vs)*120px)]">
        <div className="container-site" data-reveal="fade">
          <HelpCenterFrame />
        </div>
      </section>
    </PageShell>
  );
}
