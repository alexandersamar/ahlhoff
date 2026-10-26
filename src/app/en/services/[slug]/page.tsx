import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServicePage from "@/components/ServicePage";
import { SERVICE_SLUGS } from "@/lib/i18n";
import { serviceBySlugFor, servicePagesFor } from "@/lib/services-locale";

export const dynamicParams = false;

export function generateStaticParams() {
  return servicePagesFor("en").map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(props: PageProps<"/en/services/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const service = serviceBySlugFor("en", slug);
  if (!service) return {};
  const de = SERVICE_SLUGS.find((p) => p[1] === slug)?.[0];
  return {
    title: `${service.title} – Dr. Ahlhoff GmbH Tax Advisers Berlin`,
    description: service.description,
    alternates: { canonical: `/en/services/${slug}/`, languages: { de: `/leistungen/${de}/`, en: `/en/services/${slug}/` } },
  };
}

export default async function Page(props: PageProps<"/en/services/[slug]">) {
  const { slug } = await props.params;
  const service = serviceBySlugFor("en", slug);
  if (!service) notFound();
  return <ServicePage service={service} locale="en" />;
}
