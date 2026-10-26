import type { Metadata } from "next";
import BlogIndex from "@/components/BlogIndex";
import { articlePageCount } from "@/lib/blog";

// page 1 is /blog/ itself
export const dynamicParams = false;

export function generateStaticParams() {
  return Array.from({ length: articlePageCount() - 1 }, (_, i) => ({ page: String(i + 2) }));
}

export async function generateMetadata({ params }: PageProps<"/blog/seite/[page]">): Promise<Metadata> {
  const { page } = await params;
  return {
    title: `Blog – Seite ${page} – Dr. Ahlhoff GmbH Steuerberatung Berlin`,
    description: `Steuer-News, Praxistipps und Neuigkeiten aus der Kanzlei Dr. Ahlhoff GmbH in Berlin-Charlottenburg — Seite ${page}.`,
    alternates: { canonical: `/blog/seite/${page}/`, languages: { de: `/blog/seite/${page}/`, en: `/en/blog/page/${page}/` } },
  };
}

export default async function BlogArchivePage({ params }: PageProps<"/blog/seite/[page]">) {
  const { page } = await params;
  return <BlogIndex page={Number(page)} />;
}
