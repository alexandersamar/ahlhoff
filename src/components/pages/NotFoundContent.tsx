"use client";

import Button from "@/components/Button";
import CornerFrame from "@/components/CornerFrame";
import PageShell from "@/components/PageShell";
import { revealDelay } from "@/lib/reveal";
import { routesFor } from "@/lib/routes";
import { useLocale } from "@/lib/use-locale";

/** 404 body in the visitor's language (the static 404.html is served for every unmatched URL, so the path decides). */
export default function NotFoundContent() {
  const locale = useLocale();
  const en = locale === "en";
  const ROUTES = routesFor(locale);
  return (
    <PageShell locale={locale}>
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
            {en ? "Page not found" : "Seite nicht gefunden"}
          </p>
          <h1 id="page-title" className="font-display text-h2 font-bold uppercase" data-reveal style={revealDelay(200)}>
            {en ? "This page has" : "Diese Seite ist"} <span className="text-blue">{en ? "moved on" : "weitergezogen"}</span>
          </h1>
          <p className="max-w-[760px] text-lead tracking-[-0.03em] text-dark/80 max-xl:text-[16px] max-xl:leading-[24px]" data-reveal style={revealDelay(300)}>
            {/* phones: the second sentence on its own line */}
            {en ? "Or it never existed." : "Oder es hat sie nie gegeben."} <br className="md:hidden" />
            {en ? "You’ll find everything important on the homepage." : "Auf der Startseite finden Sie alles Wichtige."}
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-[10px] max-md:flex-col max-md:items-center" data-reveal style={revealDelay(400)}>
          <Button href={ROUTES.home} className="max-md:px-[30px] max-md:text-[16px] max-md:leading-[20px]">
            {en ? "Go to homepage" : "Zur Startseite"}
          </Button>
          <Button href={ROUTES.kontakt} variant="outline" className="max-md:px-[29px] max-md:text-[16px] max-md:leading-[20px]">
            {en ? "Get in touch" : "Kontakt aufnehmen"}
          </Button>
        </div>
      </section>
    </PageShell>
  );
}
