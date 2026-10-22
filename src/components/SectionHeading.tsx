import type { ReactNode } from "react";
import { revealDelay } from "@/lib/reveal";

type SectionHeadingProps = {
  /** id for the <h2>, referenced by the section's aria-labelledby */
  id: string;
  /** eyebrow number, e.g. "01" */
  number?: string;
  /** eyebrow label, e.g. "Leistungen" (rendered uppercase) */
  eyebrow: string;
  /** H2 content; wrap accent words in <span className="text-blue"> */
  title: ReactNode;
  intro?: ReactNode;
  /** "lg-left": centred below lg, left-aligned from lg (Über uns) */
  align?: "center" | "left" | "lg-left";
  /** "dark" = white H2/intro and blue-light-new eyebrow, for dark (bg-dark / photo) backgrounds */
  tone?: "light" | "dark";
  /** Barlow weight of the H2: most titles are Bold, some Figma titles use SemiBold */
  weight?: "bold" | "semibold";
  /** vertical gap between eyebrow / H2 / intro: 10px (services, team, steps, faq, about) or 20px (contact) */
  gap?: 10 | 20 | "lg-20";
  /** Hanken weight of the intro: Regular (services) or Light (steps, contact) */
  introWeight?: "regular" | "light";
  /** intro max width class (default 760; Über uns values: 660, client's pick) */
  introWidth?: string;
  className?: string;
};

/**
 * Section title block used across the homepage (Figma "title": eyebrow "01 — LEISTUNGEN",
 * Barlow H2 70/70 −0.05em, Hanken 18/26 −0.03em intro at 80% opacity, 16/24 from 960 down like the hero lead; Figma 9403:6820, 6622, 6541, 6521, 6426, 6709).
 */
export default function SectionHeading({
  id,
  number,
  eyebrow,
  title,
  intro,
  align = "center",
  tone = "light",
  weight = "bold",
  gap = 10,
  introWeight = "regular",
  introWidth = "max-w-[760px]",
  className = "",
}: SectionHeadingProps) {
  const centered = align === "center";
  const dark = tone === "dark";

  return (
    <div className={`flex flex-col ${gap === 20 ? "gap-5" : gap === "lg-20" ? "gap-[10px] lg:gap-5" : "gap-[10px]"} ${centered ? "items-center text-center" : align === "lg-left" ? "items-center text-center lg:items-start lg:text-left" : "items-start"} ${className}`}>
      <p
        className={`flex items-center gap-[10px] text-label font-bold uppercase ${dark ? "text-blue-light-new" : "text-blue"}`}
        data-reveal
      >
        {/* "01 — LABEL" on the homepage; sub-pages show "— LABEL" (no number, same dash) */}
        {number && <span>{number}</span>}
        <span aria-hidden className="h-px w-5 bg-current" />
        <span>{eyebrow}</span>
      </p>
      <h2
        id={id}
        className={`font-display text-h2 uppercase ${weight === "semibold" ? "font-semibold" : "font-bold"} ${dark ? "text-white" : "text-dark"}`}
        data-reveal
        style={revealDelay(100)}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={`${introWidth} text-lead tracking-[-0.03em] max-xl:text-[16px] max-xl:leading-[24px] ${introWeight === "light" ? "font-light" : ""} ${dark ? "text-white/80" : "text-dark/80"}`}
          data-reveal
          style={revealDelay(200)}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
