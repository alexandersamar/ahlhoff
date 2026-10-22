"use client";

import Image from "next/image";
import { useState } from "react";

// 52px circles = the homepage's social circles (team LinkedIn)
const CIRCLE =
  "grid size-13 place-items-center rounded-full bg-blue shadow-button-inset transition-[background-color,box-shadow] hover:bg-red-dark hover:shadow-button-inset-hover";

/** "Artikel teilen": LinkedIn, XING, Facebook, e-mail and copy link — plain share links, no third-party scripts. */
export default function ShareBar({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  // the URL is read at click time (static export: no request URL on the server)
  const open = (build: (url: string) => string) => () => {
    window.open(build(encodeURIComponent(location.href)), "_blank", "noopener,noreferrer");
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked — nothing to do */
    }
  };

  const NETWORKS = [
    { label: "LinkedIn", icon: "/images/footer/linkedin.svg", url: (u: string) => `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
    { label: "XING", icon: "/images/footer/xing.svg", url: (u: string) => `https://www.xing.com/spi/shares/new?url=${u}` },
    { label: "Facebook", icon: "/images/footer/facebook.svg", url: (u: string) => `https://www.facebook.com/sharer/sharer.php?u=${u}` },
  ];

  return (
    <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-4 bg-dark px-[30px] py-5 text-white sm:justify-between">
      <p className="text-[18px] leading-[24px] font-extrabold tracking-[-0.05em] 2xl:text-[20px] 2xl:leading-[26px]">Artikel teilen</p>
      <div className="flex flex-wrap items-center gap-[10px]">
        {NETWORKS.map((n) => (
          <button key={n.label} type="button" onClick={open(n.url)} aria-label={`Auf ${n.label} teilen`} className={CIRCLE}>
            <Image src={n.icon} alt="" width={20} height={20} className="size-5 brightness-0 invert" />
          </button>
        ))}
        <button
          type="button"
          onClick={() => (location.href = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(location.href)}`)}
          aria-label="Per E-Mail teilen"
          className={CIRCLE}
        >
          <Image src="/images/social/mail.svg" alt="" width={20} height={20} className="size-5" />
        </button>
        {/* client's pick (L6): a quiet text link — copy glyph + underline; hover blue-light-new (links on dark) */}
        <button
          type="button"
          onClick={copy}
          className="flex h-13 items-center gap-[10px] px-2 text-body font-bold underline decoration-white/40 underline-offset-4 transition-colors hover:text-blue-light-new hover:decoration-current"
        >
          {/* two sheets drawn with borders (no Figma icon for "copy") */}
          <span aria-hidden className="relative block size-4 shrink-0">
            <span className="absolute top-0 left-0 size-[11px] rounded-[2px] border-[1.5px] border-current" />
            <span className="absolute right-0 bottom-0 size-[11px] rounded-[2px] border-[1.5px] border-current bg-dark" />
          </span>
          <span aria-live="polite">{copied ? "Link kopiert ✓" : "Link kopieren"}</span>
        </button>
      </div>
    </div>
  );
}
