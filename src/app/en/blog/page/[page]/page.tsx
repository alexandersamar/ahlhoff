import type { Metadata } from "next";
import BlogIndex from "@/components/BlogIndex";
import { articlePageCount } from "@/lib/blog";

// page 1 is /en/blog/ itself
export const dynamicParams = false;

export function generateStaticParams() {
  return Array.from({ length: articlePageCount() - 1 }, (_, i) => ({ page: String(i + 2) }));
}

export async function generateMetadata({ params }: PageProps<"/en/blog/page/[page]">): Promise<Metadata> {
  const { page } = await params;
  return {
    title: `Blog – Page ${page} – Dr. Ahlhoff GmbH Tax Advisers Berlin`,
    description: `Tax news, practical tips and updates from Dr. Ahlhoff GmbH in Berlin-Charlottenburg — page ${page}.`,
    alternates: { canonical: `/en/blog/page/${page}/`, languages: { de: `/blog/seite/${page}/`, en: `/en/blog/page/${page}/` } },
  };
}

export default async function BlogArchivePageEn({ params }: PageProps<"/en/blog/page/[page]">) {
  const { page } = await params;
  return <BlogIndex page={Number(page)} locale="en" />;
}
