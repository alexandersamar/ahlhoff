import type { Metadata } from "next";
import CtaBanner from "@/components/CtaBanner";
import { PageHeader } from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import LegalNoticeContent from "@/content/en/LegalNoticeContent";

export const metadata: Metadata = {
  title: "Legal notice – Dr. Ahlhoff GmbH",
  description: "Legal notice of Dr. Ahlhoff GmbH, Steuerberatungsgesellschaft Treuhandgesellschaft, Kaiserdamm 31, 14057 Berlin.",
  alternates: { canonical: "/en/legal-notice/", languages: { de: "/impressum/", en: "/en/legal-notice/" } },
};

/** English courtesy translation of the Impressum (content/en/LegalNoticeContent). */
export default function LegalNoticePage() {
  return (
    <PageShell locale="en">
      <PageHeader eyebrow="Legal" title="Legal notice" />
      <LegalNoticeContent />
      <CtaBanner
        locale="en"
        title="Questions? We’re here for you"
        text={
          <>
            Give us a call or send us a message.
            <br />
            We will get back to you within 24&nbsp;hours.
          </>
        }
      />
    </PageShell>
  );
}
