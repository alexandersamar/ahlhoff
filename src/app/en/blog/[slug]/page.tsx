import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticlePageContent from "@/components/pages/ArticlePageContent";
import { articleBySlugFor, articlesFor } from "@/lib/blog-locale";
import { BLOG_SLUGS } from "@/lib/i18n";

export const dynamicParams = false;

export function generateStaticParams() {
  return articlesFor("en").map((a) => ({ slug: a.slug }));
}

export async function generateMetadata(props: PageProps<"/en/blog/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const a = articleBySlugFor("en", slug);
  if (!a) return {};
  const de = BLOG_SLUGS.find((p) => p[1] === slug)?.[0];
  return {
    title: `${a.title} – Dr. Ahlhoff GmbH`,
    description: a.excerpt,
    alternates: { canonical: `/en/blog/${slug}/`, languages: { de: `/blog/${de}/`, en: `/en/blog/${slug}/` } },
  };
}

export default async function ArticlePageEn(props: PageProps<"/en/blog/[slug]">) {
  const { slug } = await props.params;
  const a = articleBySlugFor("en", slug);
  if (!a) notFound();
  return <ArticlePageContent article={a} locale="en" />;
}
