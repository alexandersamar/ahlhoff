import type { Metadata } from "next";
import AboutPageContent from "@/components/pages/AboutPageContent";

export const metadata: Metadata = {
  title: "About us – Dr. Ahlhoff GmbH Tax Advisers Berlin",
  description:
    "Since 1981, Dr. Ahlhoff GmbH in Berlin-Charlottenburg has advised medium-sized businesses, freelancers and private individuals — personal, digital and forward-looking.",
  alternates: { canonical: "/en/about/", languages: { de: "/ueber-uns/", en: "/en/about/" } },
};

export default function AboutPageEn() {
  return <AboutPageContent locale="en" />;
}
