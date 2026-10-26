import type { Metadata } from "next";
import AboutPageContent from "@/components/pages/AboutPageContent";

export const metadata: Metadata = {
  title: "Über uns – Dr. Ahlhoff GmbH Steuerberatung Berlin",
  description:
    "Seit 1981 berät die Dr. Ahlhoff GmbH in Berlin-Charlottenburg mittelständische Unternehmen, Freiberufler und Privatpersonen — persönlich, digital und zukunftsorientiert.",
  alternates: { canonical: "/ueber-uns/", languages: { de: "/ueber-uns/", en: "/en/about/" } },
};

/* Approved by the client (texts, facts, timeline, personal address). Content in components/pages/AboutPageContent. */
export default function UeberUnsPage() {
  return <AboutPageContent />;
}
