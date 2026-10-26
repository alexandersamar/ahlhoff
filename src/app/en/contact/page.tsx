import type { Metadata } from "next";
import ContactPageContent from "@/components/pages/ContactPageContent";

export const metadata: Metadata = {
  title: "Contact – Dr. Ahlhoff GmbH Tax Advisers Berlin",
  description:
    "Dr. Ahlhoff GmbH, Kaiserdamm 31, 14057 Berlin · Phone +49 30 306985-0 · email@ahlhoff.de — request a callback, we will get back to you within 24 hours.",
  alternates: { canonical: "/en/contact/", languages: { de: "/kontakt/", en: "/en/contact/" } },
};

export default function ContactPageEn() {
  return <ContactPageContent locale="en" />;
}
