import type { Metadata } from "next";
import BlogIndex from "@/components/BlogIndex";

export const metadata: Metadata = {
  title: "Blog – Dr. Ahlhoff GmbH Steuerberatung Berlin",
  description: "Steuer-News, Praxistipps und Neuigkeiten aus der Kanzlei Dr. Ahlhoff GmbH in Berlin-Charlottenburg.",
  alternates: { canonical: "/blog/", languages: { de: "/blog/", en: "/en/blog/" } },
};

export default function BlogPage() {
  return <BlogIndex page={1} />;
}
