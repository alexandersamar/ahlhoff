import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServicePage from "@/components/ServicePage";
import { SERVICE_SLUGS } from "@/lib/i18n";
import { SERVICE_PAGES, serviceBySlug } from "@/lib/services-content";

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_PAGES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(props: PageProps<"/leistungen/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const service = serviceBySlug(slug);
  if (!service) return {};
  return {
    title: `${service.title} – Dr. Ahlhoff GmbH Steuerberatung Berlin`,
    description: service.description,
    alternates: {
      canonical: `/leistungen/${slug}/`,
      languages: { de: `/leistungen/${slug}/`, en: `/en/services/${SERVICE_SLUGS.find((p) => p[0] === slug)?.[1]}/` },
    },
  };
}

export default async function Page(props: PageProps<"/leistungen/[slug]">) {
  const { slug } = await props.params;
  const service = serviceBySlug(slug);
  if (!service) notFound();
  return <ServicePage service={service} />;
}
