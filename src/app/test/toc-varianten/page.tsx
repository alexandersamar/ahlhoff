import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageShell from "@/components/PageShell";
import { CARD } from "@/lib/styles";

/*
 * TEST PAGE (not linked, noindex): 10 ways to give the "Inhaltsübersicht" (Datenschutz, articles) a background, built from
 * homepage parts (card surface, blue form box, dark Über uns surface, step numbers, FAQ cards). Static: the 2nd item is
 * shown as the active one. Delete before launch.
 */
export const metadata: Metadata = { title: "Test – Inhaltsübersicht", robots: { index: false, follow: false } };

const ITEMS = ["Datenschutz auf einen Blick", "Hosting", "Allgemeine Hinweise", "Datenerfassung", "Plugins und Tools"];
const ACTIVE = 1;

const Eyebrow = ({ light = false }: { light?: boolean }) => (
  <p className={`flex items-center gap-[10px] text-label font-bold uppercase ${light ? "text-white/60" : "text-blue"}`}>
    <span aria-hidden className="h-px w-5 bg-current" />
    Inhaltsübersicht
  </p>
);

/** the current list (left line, active item blue + bold) */
function LineList({ light = false, activeClass, lineClass }: { light?: boolean; activeClass?: string; lineClass?: string }) {
  return (
    <ol className={`flex flex-col border-l ${lineClass ?? (light ? "border-white/20" : "border-blue/20")}`}>
      {ITEMS.map((t, i) => (
        <li key={t}>
          <a
            href="#"
            className={`-ml-px block border-l py-2 pl-4 text-body tracking-[-0.03em] ${
              i === ACTIVE ? (activeClass ?? (light ? "border-white font-bold text-white" : "border-blue font-bold text-blue")) : `border-transparent ${light ? "text-white/60" : "text-dark/60"}`
            }`}
          >
            {t}
          </a>
        </li>
      ))}
    </ol>
  );
}

/** a slice of the Datenschutz text card, to see the menu in context */
function TextCard() {
  return (
    <div className={`${CARD} p-[30px] md:p-10`}>
      <div className="prose-site">
        <h2>1. Datenschutz auf einen Blick</h2>
        <h3>Allgemeine Hinweise</h3>
        <p>
          Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website
          besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.
        </p>
      </div>
    </div>
  );
}

function Variant({ n, title, note, toc }: { n: number | string; title: string; note: string; toc: ReactNode }) {
  return (
    <section aria-labelledby={`t${n}`} className="border-t border-dark/10 py-(--hg)">
      <div className="container-site flex flex-col gap-5">
        <header className="flex flex-col gap-1">
          <h2 id={`t${n}`} className="text-[18px] leading-[24px] font-extrabold tracking-[-0.05em] text-blue 2xl:text-[20px] 2xl:leading-[26px]">
            Variante {n} — {title}
          </h2>
          <p className="text-[14px] leading-5 text-dark/60">{note}</p>
        </header>
        <div className="grid items-start gap-10 lg:grid-cols-[calc(var(--s)*340px)_minmax(0,1fr)] xl:gap-[60px] 2xl:gap-[100px]">
          {toc}
          <TextCard />
        </div>
      </div>
    </section>
  );
}

export default function TocVariantenPage() {
  return (
    <PageShell>
      <div className="container-site pt-[110px] pb-(--hg) md:pt-[140px] lg:pt-[190px] 2xl:pt-[210px]">
        <h1 className="font-display text-h2 font-bold uppercase">
          Test: <span className="text-blue">Inhaltsübersicht</span>
        </h1>
        <p className="mt-[10px] max-w-[760px] text-lead text-dark/80 max-xl:text-[16px] max-xl:leading-[24px]">
          10 Varianten mit Hintergrund für das Inhaltsverzeichnis (Datenschutz, Blog-Artikel). Rechts jeweils die Textkarte zum Vergleich.
        </p>
      </div>

      <Variant
        n={1}
        title="Weiße Karte wie der Text"
        note="Dieselbe Kartenfläche wie die Textkarte (Weiß → Weiß 60 %, Verlaufsrand, Schatten) — Menü und Text wirken als Paar."
        toc={
          <nav className={`${CARD} flex flex-col gap-4 p-[30px]`}>
            <Eyebrow />
            <LineList />
          </nav>
        }
      />

      <Variant
        n={2}
        title="Blaue Fläche wie das Formular"
        note="Blau wie „Rückruf anfragen“: klarer Kontrast zum weißen Text, aktiver Punkt weiß."
        toc={
          <nav className="flex flex-col gap-4 bg-blue p-[30px]">
            <Eyebrow light />
            <LineList light />
          </nav>
        }
      />

      <Variant
        n={3}
        title="Dunkle Fläche wie „Über uns“"
        note="Dunkelblau, aktiver Punkt in blue-light-new (Regel für Links auf Dunkel) — sehr ruhig, setzt einen Akzent."
        toc={
          <nav className="flex flex-col gap-4 bg-dark p-[30px]">
            <Eyebrow light />
            <LineList light activeClass="border-blue-light-new font-bold text-blue-light-new" />
          </nav>
        }
      />

      <Variant
        n={4}
        title="Weiße Karte mit Nummern"
        note="01–05 wie die Kapitel der Datenschutzerklärung; der aktive Punkt bekommt eine zarte blaue Fläche statt der Linie."
        toc={
          <nav className={`${CARD} flex flex-col gap-4 p-[30px]`}>
            <Eyebrow />
            <ol className="flex flex-col gap-1">
              {ITEMS.map((t, i) => (
                <li key={t}>
                  <a href="#" className={`flex items-baseline gap-[14px] px-[14px] py-[10px] text-body tracking-[-0.03em] ${i === ACTIVE ? "bg-blue/5 font-bold text-blue" : "text-dark/60"}`}>
                    <span className={`font-bold ${i === ACTIVE ? "text-blue" : "text-blue/40"}`}>{String(i + 1).padStart(2, "0")}</span>
                    {t}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        }
      />

      <Variant
        n="4b"
        title="Weiße Karte mit Nummern + Linie (4 mit der Linie aus 1)"
        note="Nummern 01–05 wie Variante 4, der aktive Punkt aber mit der blauen Linie links wie Variante 1 (keine Fläche)."
        toc={
          <nav className={`${CARD} flex flex-col gap-4 p-[30px]`}>
            <Eyebrow />
            <ol className="flex flex-col border-l border-blue/20">
              {ITEMS.map((t, i) => (
                <li key={t}>
                  <a
                    href="#"
                    className={`-ml-px flex items-baseline gap-[14px] border-l py-2 pl-4 text-body tracking-[-0.03em] ${
                      i === ACTIVE ? "border-blue font-bold text-blue" : "border-transparent text-dark/60"
                    }`}
                  >
                    <span className={`font-bold ${i === ACTIVE ? "text-blue" : "text-blue/40"}`}>{String(i + 1).padStart(2, "0")}</span>
                    {t}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        }
      />

      <Variant
        n={5}
        title="Glas (transparent)"
        note="Weiß 40 % mit Unschärfe und feinem blauen Rand — Hintergrund ja, aber leichter als eine volle Karte."
        toc={
          <nav className="flex flex-col gap-4 border border-blue/20 bg-white/40 p-[29px] backdrop-blur-glass">
            <Eyebrow />
            <LineList />
          </nav>
        }
      />

      <Variant
        n={6}
        title="Weiße Karte, aktiver Punkt blau gefüllt"
        note="Der aktive Abschnitt als volle blaue Zeile — man sieht sofort, wo man ist."
        toc={
          <nav className={`${CARD} flex flex-col gap-4 p-[30px]`}>
            <Eyebrow />
            <ol className="flex flex-col gap-1">
              {ITEMS.map((t, i) => (
                <li key={t}>
                  <a href="#" className={`block px-[14px] py-[10px] text-body tracking-[-0.03em] ${i === ACTIVE ? "bg-blue font-bold text-white shadow-button-inset" : "text-dark/60"}`}>
                    {t}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        }
      />

      <Variant
        n={7}
        title="Weiße Karte mit Trennlinien"
        note="Zeilen getrennt durch feine Linien (wie Team- und Zitatkarten), aktiver Punkt blau mit kurzem Strich davor."
        toc={
          <nav className={`${CARD} flex flex-col gap-4 p-[30px]`}>
            <Eyebrow />
            <ol className="flex flex-col">
              {ITEMS.map((t, i) => (
                <li key={t} className="border-b border-dark/10 last:border-b-0">
                  <a href="#" className={`flex items-center gap-[10px] py-[12px] text-body tracking-[-0.03em] ${i === ACTIVE ? "font-bold text-blue" : "text-dark/60"}`}>
                    {i === ACTIVE && <span aria-hidden className="h-px w-3 bg-current" />}
                    {t}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        }
      />

      <Variant
        n={8}
        title="Weiße Karte mit Lesefortschritt"
        note="Die Linie links füllt sich beim Lesen blau (hier bei 40 %) — zeigt, wie weit man im Text ist."
        toc={
          <nav className={`${CARD} flex flex-col gap-4 p-[30px]`}>
            <Eyebrow />
            <div className="relative">
              <span aria-hidden className="absolute top-0 left-0 h-[40%] w-[2px] bg-blue" />
              <LineList activeClass="border-transparent font-bold text-blue" />
            </div>
          </nav>
        }
      />

      <Variant
        n={9}
        title="Einzelne Karten wie die FAQ"
        note="Jeder Abschnitt eine eigene kleine Karte (10 Abstand, wie FAQ / Leistungen); die aktive Karte blau umrandet."
        toc={
          <nav className="flex flex-col gap-[10px]">
            <div className="mb-[10px]">
              <Eyebrow />
            </div>
            {ITEMS.map((t, i) => (
              <a key={t} href="#" className={`${CARD} block px-5 py-[14px] text-body tracking-[-0.03em] ${i === ACTIVE ? "font-bold text-blue ring-1 ring-blue" : "text-dark/70"}`}>
                {t}
              </a>
            ))}
          </nav>
        }
      />

      <Variant
        n={10}
        title="Karte mit blauer Kopfzeile"
        note="Oben ein blauer Streifen mit „Inhaltsübersicht“, darunter die weiße Liste — wie ein Fenster/Panel."
        toc={
          <nav className={`${CARD} flex flex-col`}>
            <div className="bg-blue px-[30px] py-5">
              <Eyebrow light />
            </div>
            <div className="p-[30px]">
              <LineList />
            </div>
          </nav>
        }
      />
      <div className="pb-[calc(var(--vs)*120px)]" />
    </PageShell>
  );
}
