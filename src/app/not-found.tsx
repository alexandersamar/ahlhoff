import type { Metadata } from "next";
import Button from "@/components/Button";
import CornerFrame from "@/components/CornerFrame";
import PageShell from "@/components/PageShell";
import { revealDelay } from "@/lib/reveal";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Seite nicht gefunden – Dr. Ahlhoff GmbH",
};

/**
 * 404 for every unmatched URL (static export → out/404.html; Next adds robots noindex) — client's pick, variant 2 of the
 * former 404 test page: the big 404 in the hero's corner frame, then eyebrow / title / text exactly like the Blog & News
 * header (PageHeader: 10 apart, same sizes), 40 to the 404 and to the buttons. The frame "scans" (animate-frame-scan). Top = the PageHeader's (110/140/190/210),
 * bottom → footer 120 × --vs (homepage rhythm).
 */
export default function NotFound() {
  return (
    <PageShell>
      <section
        aria-labelledby="page-title"
        className="container-site flex flex-col items-center gap-10 pt-[110px] pb-[calc(var(--vs)*120px)] text-center md:pt-[140px] lg:pt-[190px] 2xl:pt-[210px]"
      >
        <div className="relative px-10 py-6 md:px-16" data-reveal="zoom">
          <CornerFrame className="absolute inset-0 animate-frame-scan motion-reduce:animate-none" />
          <span className="font-display text-[120px] leading-none font-bold text-blue md:text-[200px]">404</span>
        </div>
        <div className="flex flex-col items-center gap-[10px]">
          <p className="flex items-center gap-[10px] text-label font-bold text-blue uppercase" data-reveal style={revealDelay(100)}>
            <span aria-hidden className="h-px w-5 bg-current" />
            Seite nicht gefunden
          </p>
          <h1 id="page-title" className="font-display text-h2 font-bold uppercase" data-reveal style={revealDelay(200)}>
            Diese Seite ist <span className="text-blue">weitergezogen</span>
          </h1>
          <p className="max-w-[760px] text-lead tracking-[-0.03em] text-dark/80 max-xl:text-[16px] max-xl:leading-[24px]" data-reveal style={revealDelay(300)}>
            {/* phones: the second sentence on its own line */}
            Oder es hat sie nie gegeben. <br className="md:hidden" />
            Auf der Startseite finden Sie alles Wichtige.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-[10px] max-md:flex-col max-md:items-center" data-reveal style={revealDelay(400)}>
          <Button href={ROUTES.home} className="max-md:px-[30px] max-md:text-[16px] max-md:leading-[20px]">
            Zur Startseite
          </Button>
          <Button href={ROUTES.kontakt} variant="outline" className="max-md:px-[29px] max-md:text-[16px] max-md:leading-[20px]">
            Kontakt aufnehmen
          </Button>
        </div>
      </section>
    </PageShell>
  );
}
