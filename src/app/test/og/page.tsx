import type { Metadata } from "next";
import PageShell from "@/components/PageShell";

/* TEST PAGE (not linked, noindex): the current social preview image (public/og.jpg) for review. Delete when approved. */
export const metadata: Metadata = { title: "Test – OG-Bild", robots: { index: false, follow: false } };

export default function OgTestPage() {
  return (
    <PageShell>
      <div className="container-site flex flex-col gap-10 pt-[150px] pb-[120px]">
        <div className="flex flex-col gap-[10px]">
          <h1 className="font-display text-h2 font-bold uppercase">Vorschaubild für Links</h1>
          <p className="text-dark/60">Variante 5 mit Hintergrund und Foto der Startseite — 1200 × 630, so wie es in WhatsApp, LinkedIn usw. erscheint.</p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element -- the image exactly as shared */}
        <img src="/og.jpg" alt="" width={1200} height={630} className="w-full max-w-[1200px] shadow-3" />
      </div>
    </PageShell>
  );
}
