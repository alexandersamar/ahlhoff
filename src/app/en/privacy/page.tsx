import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import PrivacyContent from "@/content/en/PrivacyContent";

export const metadata: Metadata = {
  title: "Privacy policy – Dr. Ahlhoff GmbH",
  description: "Information on the processing of personal data on the website of Dr. Ahlhoff GmbH.",
  alternates: { canonical: "/en/privacy/", languages: { de: "/datenschutz/", en: "/en/privacy/" } },
};

/** English courtesy translation of the Datenschutzerklärung (content/en/PrivacyContent). */
export default function PrivacyPage() {
  return (
    <LegalPage
      locale="en"
      eyebrow="Legal"
      title="Privacy policy"
      intro="The protection of your personal data is of particular importance to us. Here you can find out which data is processed when you visit this website."
      toc={[
        { id: "ueberblick", label: "Data protection at a glance" },
        { id: "hosting", label: "Hosting" },
        { id: "allgemeine-hinweise", label: "General information" },
        { id: "datenerfassung", label: "Data collection" },
        { id: "plugins", label: "Plugins and tools" },
      ]}
    >
      <PrivacyContent />
    </LegalPage>
  );
}
