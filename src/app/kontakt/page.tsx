import type { Metadata } from "next";
import ContactPageContent from "@/components/pages/ContactPageContent";

export const metadata: Metadata = {
  title: "Kontakt – Dr. Ahlhoff GmbH Steuerberatung Berlin",
  description:
    "Dr. Ahlhoff GmbH, Kaiserdamm 31, 14057 Berlin · Telefon (030) 306985-0 · email@ahlhoff.de — fordern Sie Ihren Rückruf an, wir melden uns innerhalb von 24 Stunden.",
  alternates: { canonical: "/kontakt/", languages: { de: "/kontakt/", en: "/en/contact/" } },
};

/** Kontakt: compact title, contact details row, contact person + map beside the callback form, cooperation steps, FAQ. */
export default function KontaktPage() {
  return <ContactPageContent />;
}
