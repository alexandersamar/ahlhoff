"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BASE_PATH } from "@/lib/base-path";
import { revealDelay } from "@/lib/reveal";
import HeaderSubmenu, { navLineTop } from "@/components/HeaderSubmenu";
import { phoneLabel } from "@/lib/firm";
import { alternatePath, type Locale } from "@/lib/i18n";
import { routesFor, serviceBaseFor, servicesFor } from "@/lib/routes";
import { useLocale } from "@/lib/use-locale";

/** `match`: path prefix that makes the item active when its href isn't a page (Leistungen → the service pages) */
type NavItem = { label: string; href: string; hasSubmenu?: boolean; match?: string };

// Nav items are separate pages — not in-page anchors. URLs live in @/lib/routes.
function navFor(locale: Locale): NavItem[] {
  const r = routesFor(locale);
  const en = locale === "en";
  return [
    { label: en ? "Home" : "Startseite", href: r.home },
    { label: en ? "Services" : "Leistungen", href: r.leistungen, hasSubmenu: true, match: serviceBaseFor(locale) },
    { label: en ? "About us" : "Über uns", href: r.ueberUns },
    { label: "Blog", href: r.blog },
    { label: en ? "Contact" : "Kontakt", href: r.kontakt },
  ];
}

const PHONE_HREF = "tel:+49303069850";

// Header size/background transition (reference: `transition: all .2s ease`); none under reduced motion.
const ANIM = "transition-all duration-200 ease-[ease] motion-reduce:transition-none";

// Top state = Figma header 9403:6945 (logo 70 / mark 66 / gap 15 / 22px wordmark / 10px tagline);
// scrolled = Figma "fixed header" 9403:9225 (logo 60 / mark 56 / gap 12 / 18px wordmark / 8px tagline).
// Below 1024 (660 step and phones) the top state already has the scrolled height and logo: only the background changes.
// Logo → home page. On the home page itself it reloads the page (fresh load at the top, no #hash, no visible scroll),
// instead of Next's no-op client navigation to the same route.
function Logo({ compact, home, onHome, label }: { compact: boolean; home: string; onHome: boolean; label: string }) {
  return (
    <Link
      href={home}
      onClick={(e) => {
        if (!onHome) return;
        e.preventDefault();
        // Fresh load like opening the page: no visible scroll-up first — the browser just must not restore the
        // old scroll offset after the reload, so the new page starts at the top.
        window.history.scrollRestoration = "manual";
        if (window.location.hash) window.location.assign(BASE_PATH + home);
        else window.location.reload();
      }}
      className={`flex items-center ${ANIM} ${compact ? "gap-[12px]" : "gap-[12px] lg:gap-[15px]"}`}
      aria-label={label}
    >
      <span
        className={`relative grid shrink-0 place-items-center overflow-clip border-2 border-white bg-blue ${ANIM} ${
          compact ? "size-[48px] md:size-[60px]" : "size-[48px] md:size-[60px] lg:size-[70px]"
        }`}
      >
        <Image
          src="/images/header/logo-mark.svg"
          alt=""
          width={66}
          height={66}
          priority
          className={`${ANIM} ${compact ? "size-[44px] md:size-[56px]" : "size-[44px] md:size-[56px] lg:size-[66px]"}`}
        />
      </span>
      <span className="flex flex-col gap-[2px] whitespace-nowrap">
        <span
          className={`font-extrabold uppercase ${ANIM} ${compact ? "text-logo-sm" : "text-logo-sm lg:text-logo"}`}
        >
          Dr. Ahlhoff GmbH
        </span>
        <span
          className={`text-dark/60 ${ANIM} ${compact ? "text-caption-sm" : "text-caption-sm lg:text-caption"}`}
        >
          Steuerberatungsgesellschaft Treuhandgesellschaft
        </span>
      </span>
    </Link>
  );
}

// Each language is its own copy of the site: German at the root, English under /en/. The inactive flag links to the
// same page in the other language (lib/i18n alternatePath), else that language's home.
const LOCALES: { code: Locale; label: string; flag: string }[] = [
  { code: "de", label: "Deutsch", flag: "/images/header/flag-de.svg" },
  { code: "en", label: "English", flag: "/images/header/flag-gb.svg" },
];

// Figma stroke is inside (96×40 total) → outline with negative offset instead of a border.
// The active language is a plain marker; the other one is a link (hand cursor) to that language's copy.
// Hover (Figma hovers 9403:9293 / 9403:9359): the inactive pill gets the same bottom→top fill, blue 30% → 1%.
function LangSwitch({ current }: { current: Locale }) {
  const other = alternatePath(usePathname() ?? "/");
  return (
    <div
      className="inline-flex items-center overflow-clip outline outline-dark/10 -outline-offset-1"
      role="group"
      aria-label={current === "de" ? "Sprache" : "Language"}
    >
      {LOCALES.map((l) => {
        const flag = <Image src={l.flag} alt="" width={24} height={16} className="rounded-[2px]" />;
        return l.code === current ? (
          <span
            key={l.code}
            aria-current="true"
            aria-label={l.label}
            className="flex items-center justify-center bg-linear-to-t from-blue/20 to-blue/[0.01] p-3"
          >
            {flag}
          </span>
        ) : (
          <a
            key={l.code}
            href={BASE_PATH + other}
            hrefLang={l.code}
            lang={l.code}
            aria-label={l.label}
            className="relative isolate flex items-center justify-center p-3 before:absolute before:inset-0 before:-z-10 before:bg-linear-to-t before:from-blue/30 before:to-blue/[0.01] before:opacity-0 before:transition-opacity hover:before:opacity-100 focus-visible:before:opacity-100"
          >
            {flag}
          </a>
        );
      })}
    </div>
  );
}

export default function Header() {
  const locale = useLocale();
  const NAV = navFor(locale);
  const SERVICES = servicesFor(locale);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [overDark, setOverDark] = useState(false);

  // Over dark sections ([data-header-dark]: about, footer, ticker) the 80% light bar turns muddy → make it opaque.
  // An IntersectionObserver watches only the band under the header (top 80px of the viewport).
  useEffect(() => {
    const targets = document.querySelectorAll("[data-header-dark]");
    if (!targets.length) return;
    let io: IntersectionObserver | undefined;
    const visible = new Set<Element>();
    const setup = () => {
      io?.disconnect();
      visible.clear();
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) visible.add(e.target);
            else visible.delete(e.target);
          }
          setOverDark(visible.size > 0);
        },
        { rootMargin: `0px 0px -${Math.max(0, window.innerHeight - 80)}px 0px` },
      );
      targets.forEach((t) => io!.observe(t));
    };
    setup();
    window.addEventListener("resize", setup);
    return () => {
      window.removeEventListener("resize", setup);
      io?.disconnect();
    };
  }, []);
  const pathname = usePathname();
  const home = routesFor(locale).home;
  // Active page state (Figma: "Startseite" = blue + underline). Only real pages can be active — the "#section"
  // anchors on the homepage never are. Startseite is active on the locale's home; other pages by path prefix.
  const isActive = (href: string) => {
    if (href.startsWith("#")) return false;
    const path = pathname.endsWith("/") ? pathname : `${pathname}/`;
    return href === "/" || href === home ? path === home : path.startsWith(href.endsWith("/") ? href : `${href}/`);
  };

  // Like the reference site: any scroll offset switches to the compact fixed header.
  // The logo's reload sets scrollRestoration to "manual" (start at the top) — restore the default afterwards,
  // so back/forward navigation keeps its scroll positions.
  useEffect(() => {
    window.history.scrollRestoration = "auto";
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 0);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Bottom line (both states) + Figma "fixed bg" (9403:9160): light 80%, background blur 30, faded in on scroll.
          Kept as a sibling of the content, so the submenu's own backdrop blur still sees the page. */}
      {/* entrance (client): the background slides down with the header items, the bottom line draws itself from the left */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0" data-reveal="down">
          <div
            className={`absolute inset-0 backdrop-blur-glass ${ANIM} ${overDark ? "bg-light" : "bg-light/80"} ${scrolled ? "opacity-100" : "opacity-0"}`}
          />
        </div>
        <span className="absolute inset-x-0 bottom-0 h-px bg-blue/10" data-reveal="line" />
      </div>

      <div
        className={`relative container-site flex items-center ${ANIM} ${
          scrolled ? "h-[70px] md:h-header-fixed" : "h-[70px] md:h-header-fixed lg:h-header"
        }`}
      >
        {/* Figma "content" (9403:6948 / 9403:9162): 1420×70 (fixed: ×60). Its own background blur is intentionally left out —
            only the full-width bar has a background (designer's decision). */}
        <div
          className={`relative flex w-full items-center justify-between ${ANIM} ${scrolled ? "h-[60px]" : "h-[60px] lg:h-[70px]"}`}
        >
          <div className="relative" data-reveal="down">
            <Logo compact={scrolled} home={home} onHome={isActive(home)} label={locale === "en" ? "Dr. Ahlhoff GmbH – Home" : "Dr. Ahlhoff GmbH – Startseite"} />
          </div>

          {/* will-change from [data-reveal] would make the nav a backdrop root and kill the submenu blur */}
          <nav
            aria-label={locale === "en" ? "Main navigation" : "Hauptnavigation"}
            className="relative hidden xl:block"
            data-reveal="down"
            style={{ ...revealDelay(100), willChange: "auto" }}
          >
            <ul className="flex items-center gap-[30px] 2xl:gap-10">
              {NAV.map((item) => {
                if (item.hasSubmenu) return <HeaderSubmenu key={item.label} label={item.label} active={isActive(item.match ?? item.href)} scrolled={scrolled} />;
                const active = isActive(item.match ?? item.href);
                return (
                  <li key={item.label}>
                    <Link
                      href={item.href === "/" ? home : item.href}
                      aria-current={active ? "page" : undefined}
                      className={`relative flex items-center gap-1 py-[10px] text-body transition-colors ${active ? "text-blue" : "hover:text-red-dark"}`}
                    >
                      {item.label}
                      {active && (
                        // outer span follows the header height (110 → 80), the inner one draws itself on load
                        <span aria-hidden className={`absolute inset-x-0 h-px ${ANIM} ${navLineTop(scrolled)}`}>
                          <span className="block h-full bg-blue" data-reveal="line-center" style={revealDelay(500)} />
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="relative flex items-center gap-[30px] 2xl:gap-10" data-reveal="down" style={revealDelay(200)}>
            {/* Figma hovers (9403:9259 → 9403:9312): the number turns blue, the icon stays blue — and rings like the phone
                buttons (client's pick) */}
            <a
              href={PHONE_HREF}
              className="group/phone hidden items-center gap-[10px] text-lead leading-[20px] font-bold whitespace-nowrap transition-colors hover:text-blue focus-visible:text-blue lg:flex"
            >
              <Image src="/images/header/phone.svg" alt="" width={20} height={20} className="group-hover/phone:animate-ring motion-reduce:group-hover/phone:animate-none" />
              {phoneLabel(locale)}
            </a>
            <div className="hidden sm:block">
              <LangSwitch current={locale} />
            </div>

            <button
              type="button"
              // 44px hit area around 24px lines: the -10px margins make the 30px gap visual (lang → lines)
              // and put the lines' right edge on the container edge
              className="group/burger relative grid size-11 place-items-center text-dark transition-colors hover:text-blue -mx-[10px] xl:hidden"
              aria-label={locale === "en" ? (open ? "Close menu" : "Open menu") : open ? "Menü schließen" : "Menü öffnen"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              {/* client's pick (burger variant 9): two 24px lines 8px apart; on hover they slide apart (top ←, bottom →),
                  open → they meet in the middle and turn into an X */}
              <span className="relative block h-5 w-6">
                <span
                  className={`absolute top-[calc(50%-1px)] left-0 h-0.5 w-6 rounded-full bg-current transition-[translate,rotate,margin] duration-500 ${
                    open ? "rotate-45" : "-translate-y-1 group-hover/burger:-ml-1"
                  }`}
                />
                <span
                  className={`absolute top-[calc(50%-1px)] left-0 h-0.5 w-6 rounded-full bg-current transition-[translate,rotate,margin] duration-500 ${
                    open ? "-rotate-45" : "translate-y-1 group-hover/burger:ml-1"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile / tablet menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-x-0 bottom-0 bg-light/95 backdrop-blur-glass transition-[opacity,visibility,top] duration-300 motion-reduce:transition-none xl:hidden ${
          scrolled ? "top-[70px] md:top-header-fixed" : "top-[70px] md:top-header-fixed lg:top-header"
        } ${open ? "visible opacity-100" : "invisible opacity-0"}`}
      >
        <nav aria-label="Mobile Navigation" className="container-site flex h-full flex-col gap-6 overflow-y-auto py-6">
          <ul className="flex flex-col">
            {NAV.map((item) => (
              <li key={item.label} className="border-b border-blue/10">
                <Link
                  href={item.href === "/" ? home : item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.match ?? item.href) ? "page" : undefined}
                  className={`block py-3 text-[20px] leading-[26px] transition-colors hover:text-blue ${isActive(item.match ?? item.href) ? "text-blue" : ""}`}
                >
                  {item.label}
                </Link>
                {item.hasSubmenu && (
                  <ul className="flex flex-col gap-[10px] pb-4 pl-4">
                    {SERVICES.map((s) => (
                      <li key={s.label}>
                        <Link
                          href={s.href}
                          onClick={() => setOpen(false)}
                          aria-current={isActive(s.href) ? "page" : undefined}
                          className={`block text-body transition-colors hover:text-blue ${isActive(s.href) ? "text-blue" : "text-dark/80"}`}
                        >
                          {s.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <a href={PHONE_HREF} className="group/phone flex items-center gap-[10px] text-body font-bold transition-colors hover:text-blue focus-visible:text-blue">
            <Image src="/images/header/phone.svg" alt="" width={20} height={20} className="group-hover/phone:animate-ring motion-reduce:group-hover/phone:animate-none" />
            {phoneLabel(locale)}
          </a>
          <div className="sm:hidden">
            <LangSwitch current={locale} />
          </div>
        </nav>
      </div>
    </header>
  );
}
