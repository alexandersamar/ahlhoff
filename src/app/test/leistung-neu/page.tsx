import type { Metadata } from "next";
import ServicePageV2 from "@/components/ServicePageV2";
import { SERVICE_EXTRAS, serviceBySlug } from "@/lib/services-content";

/* TEST PAGE (not linked, noindex): version 2 of the first service page (competitor review) — compare with
   /leistungen/erstellung-jahresabschluesse-finanzbuchfuehrungen/. Delete when rolled out. */
export const metadata: Metadata = { title: "Test – Leistungsseite v2", robots: { index: false, follow: false } };

const SLUG = "erstellung-jahresabschluesse-finanzbuchfuehrungen";

export default function LeistungNeuPage() {
  return <ServicePageV2 service={serviceBySlug(SLUG)!} extras={SERVICE_EXTRAS[SLUG]} />;
}
