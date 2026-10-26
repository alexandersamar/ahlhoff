import type { Metadata } from "next";
import BlogIndex from "@/components/BlogIndex";

export const metadata: Metadata = {
  title: "Blog – Dr. Ahlhoff GmbH Tax Advisers Berlin",
  description: "Tax news, practical tips and updates from Dr. Ahlhoff GmbH in Berlin-Charlottenburg.",
  alternates: { canonical: "/en/blog/", languages: { de: "/blog/", en: "/en/blog/" } },
};

export default function BlogPageEn() {
  return <BlogIndex page={1} locale="en" />;
}
