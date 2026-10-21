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
        <button type="button" onClick={copy} className="h-13 rounded-pill border border-white/40 px-6 text-body font-bold transition-colors hover:border-white hover:bg-white/10">
          <span aria-live="polite">{copied ? "Link kopiert ✓" : "Link kopieren"}</span>
        </button>
      </div>
    </div>
  );
}
