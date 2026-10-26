import type { Metadata } from "next";
import HelpCenterFrame from "@/components/HelpCenterFrame";
import { PageHeader } from "@/components/PageHero";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Hilfecenter – Dr. Ahlhoff GmbH Steuerberatung Berlin",
  description: "Antworten rund um DATEV, Belege, Lohn und E-Rechnung — das Hilfecenter für Mandanten der Dr. Ahlhoff GmbH.",
  alternates: { canonical: "/hilfecenter/", languages: { de: "/hilfecenter/", en: "/en/help-center/" } },
};

/** Help center (client's brief): the fragdeinekanzlei.de iframe under a compact page header; linked from the footer. */
export default function HilfecenterPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Hilfecenter"
        title={
          <>
            Antworten für <span className="text-blue">unsere Mandanten</span>
          </>
        }
        intro="Anleitungen und Antworten zu DATEV, Belegen, Lohn und E-Rechnung — jederzeit abrufbar."
      />
      <section aria-label="Hilfe-Center" className="pb-[calc(var(--vs)*120px)]">
        <div className="container-site" data-reveal="fade">
          <HelpCenterFrame />
        </div>
      </section>
    </PageShell>
  );
}
