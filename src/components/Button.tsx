import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "outline";
type Size = "md" | "sm";

const BASE = "group flex items-center justify-center gap-[10px] rounded-pill font-bold";

const SIZES: Record<Size, string> = {
  // Figma "Erstgespräch vereinbaren": 60px high, 18/30
  md: "text-lead leading-[30px]",
  // Figma "Mehr erfahren": 50px high, 16/20
  sm: "text-body",
};

// Figma padding 35/15 (md) and 25/15 (sm). Figma draws strokes inside the box, CSS borders add to it —
// so the bordered outline variant gets 1px less padding to keep the same outer size.
const PADDING: Record<Variant, Record<Size, string>> = {
  primary: { md: "px-[35px] py-[15px]", sm: "px-[25px] py-[15px]" },
  outline: { md: "px-[34px] py-[14px]", sm: "px-[24px] py-[14px]" },
};

// Hover states from Figma information › hovers (`9403:7734`): red → red-dark, inner shadow flips to light-from-below;
// outline → red-dark text/border on a 5% red-dark tint.
const PRIMARY = "bg-red text-white shadow-button-inset transition-[background-color,box-shadow] hover:bg-red-dark hover:shadow-button-inset-hover";
const OUTLINE =
  "border border-blue/40 bg-blue/[0.01] text-blue backdrop-blur-glass transition-colors hover:border-red-dark/40 hover:bg-red-dark/5 hover:text-red-dark";
const VARIANTS: Record<Variant, Record<Size, string>> = {
  primary: { md: PRIMARY, sm: PRIMARY },
  outline: { md: OUTLINE, sm: OUTLINE },
};

/** Classes for a pill button — also for `<button>` elements (forms) that can't use `<Button>`. */
export function buttonClassName(variant: Variant = "primary", size: Size = "md") {
  return `${BASE} ${SIZES[size]} ${PADDING[variant][size]} ${VARIANTS[variant][size]}`;
}

export function ButtonArrow({ variant = "primary" }: { variant?: Variant }) {
  if (variant === "primary") {
    // Figma hovers: ↗ turns into → on hover. The ↗ rotates 45° and fades into the → export,
    // which rotates in from -45°, so the end state is the exact Figma asset (15.81×14.35, offset as in Figma).
    const turn = "transition-[rotate,opacity]";
    return (
      <span className="relative size-[14px] shrink-0">
        <Image
          src="/images/ui/arrow-up-right.svg"
          alt=""
          width={14}
          height={14}
          className={`absolute inset-0 ${turn} group-hover:rotate-45 group-hover:opacity-0`}
        />
        <Image
          src="/images/ui/arrow-right-white.svg"
          alt=""
          width={15.8107}
          height={14.3536}
          className={`absolute top-0 left-[-1.057px] max-w-none -rotate-45 opacity-0 ${turn} group-hover:rotate-0 group-hover:opacity-100`}
        />
      </span>
    );
  }
  // Figma hovers: blue → turns into a red-dark ↘ on hover. The → (15.81×14.12 incl. stroke overflow, in a 14×12
  // slot) rotates 45° and fades into the ↘ export (14×14 frame, 1px above the slot), which rotates in from -45°.
  const turn = "transition-[rotate,opacity]";
  return (
    <span className="relative h-[12px] w-[14px] shrink-0">
      <Image
        src="/images/ui/arrow-right.svg"
        alt=""
        width={15.8107}
        height={14.1213}
        className={`absolute top-[-1.06px] left-[-0.75px] max-w-none ${turn} group-hover:rotate-45 group-hover:opacity-0`}
      />
      <Image
        src="/images/ui/arrow-down-right-hover.svg"
        alt=""
        width={14}
        height={14}
        className={`absolute top-[-1px] left-0 max-w-none -rotate-45 opacity-0 ${turn} group-hover:rotate-0 group-hover:opacity-100`}
      />
    </span>
  );
}

type ButtonProps = {
  href: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

/** Pill link-button with arrow. */
export default function Button({ href, variant = "primary", size = "md", className = "", children }: ButtonProps) {
  return (
    <Link href={href} className={`${buttonClassName(variant, size)} ${className}`}>
      {children}
      <ButtonArrow variant={variant} />
    </Link>
  );
}
