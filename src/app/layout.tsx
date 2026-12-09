import type { Metadata } from "next";
import { Barlow_Condensed, Hanken_Grotesk } from "next/font/google";
import AnchorScroll from "@/components/AnchorScroll";
import CookieNotice from "@/components/CookieNotice";
import FirmJsonLd from "@/components/FirmJsonLd";
import RevealObserver from "@/components/RevealObserver";
import { BASE_PATH } from "@/lib/base-path";
import { SITE_URL } from "@/lib/firm";
import "./globals.css";

// Body / UI font — variable font, weights used in Figma: 300, 400, 700, 800
const hankenGrotesk = Hanken_Grotesk({
  variable: "--font-hanken-grotesk",
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  display: "swap",
});

// Display font for headlines (H1 in Hero)
const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  weight: ["600", "700"],
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // Preview builds (GitHub Pages, PREVIEW=1): keep every page out of search engines — the real site is ahlhoff.de
  ...(process.env.PREVIEW ? { robots: { index: false, follow: false } } : {}),
  title: "Dr. Ahlhoff GmbH – Steuerberatungsgesellschaft in Berlin",
  description:
    "Proaktive Steuerberatung, die mitdenkt. Wir begleiten wachstumsorientierte Unternehmer bei Buchhaltung, Jahresabschluss, Steuergestaltung und strategischen Entscheidungen – deutschlandweit.",
  // social previews: one shared image (public/og.jpg, 1200×630); pages without their own openGraph inherit this
  openGraph: {
    type: "website",
    locale: "de_DE",
    siteName: "Dr. Ahlhoff GmbH",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Dr. Ahlhoff GmbH – Steuerberatung in Berlin-Charlottenburg" }],
  },
  twitter: { card: "summary_large_image" },
};

// Sets lang="en" on the English pages (one root layout serves both languages; the server HTML says "de").
// Marks JS as available before first paint, so [data-reveal] elements start hidden
// only when the observer can actually reveal them. Smooth scrolling (data-smooth) switches on only after load, once the
// browser has restored the scroll position of a reload — instantly instead of animating down from the top.
const jsFlagScript = `(function(d){d.setAttribute("data-js","");var p=location.pathname.slice(${JSON.stringify(BASE_PATH)}.length);if(p==="/en"||p.indexOf("/en/")===0)d.lang="en";addEventListener("load",function(){setTimeout(function(){d.setAttribute("data-smooth","")},300)})})(document.documentElement)`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // data-scroll-behavior="smooth": globals.css makes html scroll smoothly (html[data-smooth]); Next 16 only switches that off during page
    // navigation when this attribute is set — without it, a new page scrolls up to the top visibly
    <html
      lang="de"
      data-scroll-behavior="smooth"
      className={`${hankenGrotesk.variable} ${barlowCondensed.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: jsFlagScript }} />
        <FirmJsonLd />
      </head>
      {/* suppressHydrationWarning: browser extensions (e.g. ColorZilla's cz-shortcut-listen) add attributes to <body>
          before React hydrates; this only silences mismatches of <body>'s own attributes, not its children. */}
      <body suppressHydrationWarning>
        {children}
        <RevealObserver />
        <AnchorScroll />
        <CookieNotice />
      </body>
    </html>
  );
}
