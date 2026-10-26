import type { Metadata } from "next";
import PageShell from "@/components/PageShell";

/* TEST PAGE (not linked, noindex): 5 alternatives for the social preview image (public/og.jpg). Delete the page and
   public/test-og/ when one is chosen. */
export const metadata: Metadata = { title: "Test – OG-Bild", robots: { index: false, follow: false } };

const VARIANTS = [
  { src: "/og.jpg", name: "Jetzt", note: "Hell, wie der erste Bildschirm der Startseite" },
  { src: "/test-og/og-1.jpg", name: "Variante 1 — Dunkel", note: "Navy, weiße Headline, rote Linie unten — fällt im Feed am stärksten auf" },
  { src: "/test-og/og-2.jpg", name: "Variante 2 — Geteilt", note: "Blaue Fläche + Bürofoto; Text „Steuerberatung in Berlin-Charlottenburg“ — lokal, sachlich" },
  { src: "/test-og/og-3.jpg", name: "Variante 3 — Minimal", note: "Ohne Foto, mit der Fakten-Leiste der Startseite — ruhig, aber wenig Persönlichkeit" },
  { src: "/test-og/og-4.jpg", name: "Variante 4 — Dunkel mit Claim", note: "„Ihre Steuern. Unsere Expertise.“ über dem unscharfen Büro, Partner rechts" },
  { src: "/test-og/og-5.jpg", name: "Variante 5 — Rahmen", note: "Hell, Bürofoto im Eckrahmen der Website, Adresse und Telefon" },
];

export default function OgTestPage() {
  return (
    <PageShell>
      <div className="container-site flex flex-col gap-[60px] pt-[150px] pb-[120px]">
        <div className="flex flex-col gap-[10px]">
          <h1 className="font-display text-h2 font-bold uppercase">Vorschaubild für Links</h1>
          <p className="text-dark/60">So erscheint die Website, wenn ein Link in WhatsApp, LinkedIn, Facebook usw. geteilt wird (1200 × 630).</p>
        </div>
        <div className="grid gap-10 lg:grid-cols-2">
          {VARIANTS.map((v) => (
            <figure key={v.src} className="flex flex-col gap-[10px]">
              {/* eslint-disable-next-line @next/next/no-img-element -- the image exactly as shared (no srcset) */}
              <img src={v.src} alt="" width={1200} height={630} className="w-full shadow-3" />
              <figcaption className="flex flex-col gap-1">
                <b className="text-[18px] leading-6">{v.name}</b>
                <span className="text-[14px] leading-5 text-dark/60">{v.note}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
