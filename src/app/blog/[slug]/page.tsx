import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticlePageContent from "@/components/pages/ArticlePageContent";
import { ARTICLES, articleBySlug } from "@/lib/blog";
import { BLOG_SLUGS } from "@/lib/i18n";

export const dynamicParams = false;

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata(props: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const a = articleBySlug(slug);
  if (!a) return {};
  const en = BLOG_SLUGS.find((p) => p[0] === slug)?.[1];
  return {
    title: `${a.title} – Dr. Ahlhoff GmbH`,
    description: a.excerpt,
    alternates: { canonical: `/blog/${slug}/`, languages: { de: `/blog/${slug}/`, en: `/en/blog/${en}/` } },
  };
}

/**
 * Single article (BeKa / Zypern structure in our design) — body in components/pages/ArticlePageContent.
 */
export default async function ArticlePage(props: PageProps<"/blog/[slug]">) {
  const { slug } = await props.params;
  const a = articleBySlug(slug);
  if (!a) notFound();
  return <ArticlePageContent article={a} />;
}
