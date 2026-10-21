import type { Metadata } from "next";
import Image from "next/image";
import PageShell from "@/components/PageShell";

/*
 * TEST PAGE (not linked, noindex): 10 hover ideas for the phone button on blue (CTA banner), next to the Figma state
 * (information › hovers 9446:2249 / 9446:2256). Each row: the live button (hover it) + both states shown statically.
 * Class strings are written out in full (live with hover:, static without) so Tailwind generates them. Delete before launch.
 */
export const metadata: Metadata = { title: "Test – Hover Telefon-Button", robots: { index: false, follow: false } };

const BASE = "flex items-center justify-center gap-[10px] rounded-pill border px-[34px] py-[14px] text-lead leading-[30px] font-bold whitespace-nowrap";

type V = {
  n: string;
  title: string;
  note: string;
  /** live: base + hover: classes */
  live: string;
  /** static normal / static hover */
  normal: string;
  hover: string;
  /** icon: "white" (social), "blue" (process) — the hover state may switch it */
  icon?: { normal: "white" | "blue"; hover: "white" | "blue"; liveHover?: string; hoverClass?: string };
};

const W = "border-white/20 bg-white/[0.01] text-white backdrop-blur-glass";

const VARIANTS: V[] = [
  {
    n: "Figma",
    title: "Aktueller Stand (Figma)",
    note: "Füllung 5 %, Rand 10 %, Text und Icon 40 % — der Button tritt beim Hover zurück.",
    live: `${W} transition-colors hover:border-white/10 hover:bg-white/5 hover:text-white/40`,
    normal: W,
    hover: "border-white/10 bg-white/5 text-white/40 backdrop-blur-glass",
    icon: { normal: "white", hover: "white", liveHover: "group-hover/b:opacity-40", hoverClass: "opacity-40" },
  },
  {
    n: "1",
    title: "Weiß gefüllt (Invertieren)",
    note: "Der Button wird weiß, Text und Icon blau — die stärkste, klarste Reaktion.",
    live: `${W} transition-colors hover:border-white hover:bg-white hover:text-blue`,
    normal: W,
    hover: "border-white bg-white text-blue",
    icon: { normal: "white", hover: "blue" },
  },
  {
    n: "2",
    title: "Rot wie der Haupt-Button",
    note: "Gleicher Hover wie die roten Pillen der Startseite (red-dark + Innenschatten) — alles wird gleich.",
    live: `${W} transition-[background-color,border-color,box-shadow] hover:border-red-dark hover:bg-red-dark hover:shadow-button-inset-hover`,
    normal: W,
    hover: "border-red-dark bg-red-dark text-white shadow-button-inset-hover",
    icon: { normal: "white", hover: "white" },
  },
  {
    n: "3",
    title: "Glas wird heller",
    note: "Füllung 15 %, Rand 60 % — der Button tritt hervor statt zurück, bleibt aber gläsern.",
    live: `${W} transition-colors hover:border-white/60 hover:bg-white/15`,
    normal: W,
    hover: "border-white/60 bg-white/15 text-white backdrop-blur-glass",
    icon: { normal: "white", hover: "white" },
  },
  {
    n: "4",
    title: "Nur der Rand",
    note: "Der Rand wird voll weiß, sonst nichts — sehr ruhig.",
    live: `${W} transition-colors hover:border-white`,
    normal: W,
    hover: "border-white bg-white/[0.01] text-white backdrop-blur-glass",
    icon: { normal: "white", hover: "white" },
  },
  {
    n: "5",
    title: "Icon klingelt",
    note: "Das Telefon-Icon wackelt kurz wie beim Klingeln; Rand wird heller.",
    live: `${W} transition-colors hover:border-white/60`,
    normal: W,
    hover: "border-white/60 bg-white/[0.01] text-white backdrop-blur-glass",
    icon: { normal: "white", hover: "white", liveHover: "group-hover/b:animate-[ring_0.6s_ease-in-out]", hoverClass: "-rotate-12" },
  },
  {
    n: "6",
    title: "Icon rückt ab",
    note: "Der Abstand zwischen Icon und Nummer wächst — wie der Pfeil, der sich im roten Button dreht.",
    live: `${W} transition-[gap,border-color] hover:gap-4 hover:border-white/60`,
    normal: W,
    hover: "gap-4 border-white/60 bg-white/[0.01] text-white backdrop-blur-glass",
    icon: { normal: "white", hover: "white" },
  },
  {
    n: "7",
    title: "Füllung von links",
    note: "Eine weiße 10-%-Fläche schiebt sich von links in den Button.",
    live: `${W} relative overflow-hidden before:absolute before:inset-0 before:origin-left before:scale-x-0 before:bg-white/10 before:transition-transform hover:before:scale-x-100`,
    normal: W,
    hover: "border-white/20 bg-white/10 text-white backdrop-blur-glass",
    icon: { normal: "white", hover: "white" },
  },
  {
    n: "8",
    title: "Nummer unterstrichen",
    note: "Wie ein Link: die Nummer bekommt eine Unterstreichung, der Button bleibt gleich.",
    live: `${W} underline-offset-4 transition-colors hover:underline hover:decoration-white/60`,
    normal: W,
    hover: "border-white/20 bg-white/[0.01] text-white underline decoration-white/60 underline-offset-4 backdrop-blur-glass",
    icon: { normal: "white", hover: "white" },
  },
  {
    n: "9",
    title: "Anheben",
    note: "Der Button hebt sich 2 px und bekommt den Kartenschatten der Startseite.",
    live: `${W} transition-[translate,box-shadow,border-color] hover:-translate-y-0.5 hover:border-white/60 hover:shadow-3`,
    normal: W,
    hover: "-translate-y-0.5 border-white/60 bg-white/[0.01] text-white shadow-3 backdrop-blur-glass",
    icon: { normal: "white", hover: "white" },
  },
  {
    n: "10",
    title: "Hellblau wie Links auf Dunkel",
    note: "Regel der Startseite für Links auf dunklem Grund: Text, Icon und Rand werden blue-light-new.",
    live: `${W} transition-colors hover:border-blue-light-new hover:text-blue-light-new`,
    normal: W,
    hover: "border-blue-light-new bg-white/[0.01] text-blue-light-new backdrop-blur-glass",
    icon: { normal: "white", hover: "white", liveHover: "group-hover/b:opacity-70", hoverClass: "opacity-70" },
  },
];

const ICON = { white: "/images/social/phone.svg", blue: "/images/process/icon-phone.svg" };

function Phone({ cls, icon, iconClass = "", live }: { cls: string; icon: "white" | "blue"; iconClass?: string; live?: { hoverIcon: "white" | "blue" } }) {
  return (
    <a href="tel:+49303069850" className={`group/b ${BASE} ${cls}`}>
      <span className={`relative z-[1] size-5 shrink-0 transition-[opacity,rotate] ${iconClass}`}>
        <Image src={ICON[icon]} alt="" width={20} height={20} className={`absolute inset-0 ${live && live.hoverIcon !== icon ? "transition-opacity group-hover/b:opacity-0" : ""}`} />
        {live && live.hoverIcon !== icon && (
          <Image src={ICON[live.hoverIcon]} alt="" width={20} height={20} className="absolute inset-0 opacity-0 transition-opacity group-hover/b:opacity-100" />
        )}
      </span>
      <span className="relative z-[1]">(030) 306985-0</span>
    </a>
  );
}

export default function HoverVariantenPage() {
  return (
    <PageShell>
      {/* "ring" keyframes for variant 5 (test only) */}
      <style>{`@keyframes ring{0%,100%{rotate:0deg}20%{rotate:-15deg}40%{rotate:12deg}60%{rotate:-8deg}80%{rotate:4deg}}`}</style>
      <div className="container-site pt-[110px] pb-(--hg) md:pt-[140px] lg:pt-[190px] 2xl:pt-[210px]">
        <h1 className="font-display text-h2 font-bold uppercase">
          Test: <span className="text-blue">Hover Telefon-Button</span>
        </h1>
        <p className="mt-[10px] max-w-[760px] text-lead text-dark/80 max-xl:text-[16px] max-xl:leading-[24px]">
          10 Ideen für den Hover des Telefon-Buttons im blauen Banner. Links der Live-Button (mit der Maus darüberfahren), rechts beide
          Zustände nebeneinander.
        </p>
      </div>

      <div className="container-site flex flex-col gap-[10px] pb-[calc(var(--vs)*120px)]">
        {VARIANTS.map((v) => (
          <section key={v.n} aria-labelledby={`h-${v.n}`} className="grid items-center gap-5 bg-blue p-[30px] md:p-10 lg:grid-cols-[minmax(0,1fr)_auto_auto_auto]">
            <div className="flex flex-col gap-1">
              <h2 id={`h-${v.n}`} className="text-[18px] leading-[24px] font-extrabold tracking-[-0.05em] text-white 2xl:text-[20px] 2xl:leading-[26px]">
                {v.n === "Figma" ? "Figma" : `Variante ${v.n}`} — {v.title}
              </h2>
              <p className="text-[14px] leading-5 text-white/60">{v.note}</p>
            </div>
            <div className="flex flex-col items-start gap-1">
              <span className="text-[13px] leading-[18px] text-white/60">Live</span>
              <Phone cls={v.live} icon={v.icon?.normal ?? "white"} iconClass={v.icon?.liveHover ?? ""} live={{ hoverIcon: v.icon?.hover ?? "white" }} />
            </div>
            <div className="flex flex-col items-start gap-1">
              <span className="text-[13px] leading-[18px] text-white/60">Normal</span>
              <Phone cls={v.normal} icon={v.icon?.normal ?? "white"} />
            </div>
            <div className="flex flex-col items-start gap-1">
              <span className="text-[13px] leading-[18px] text-white/60">Hover</span>
              <Phone cls={v.hover} icon={v.icon?.hover ?? "white"} iconClass={v.icon?.hoverClass ?? ""} />
            </div>
          </section>
        ))}
      </div>
    </PageShell>
  );
}
