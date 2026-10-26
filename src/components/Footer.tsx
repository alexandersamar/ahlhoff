import Image from "next/image";
import Link from "next/link";
import CookieSettingsButton from "@/components/CookieSettingsButton";
import { revealDelay } from "@/lib/reveal";
import { phoneLabel } from "@/lib/firm";
import type { Locale } from "@/lib/i18n";
import { firmFor, routesFor, servicesFor, SOCIAL, type PageLink } from "@/lib/routes";

type FooterLink = PageLink;

const firmLinks = (locale: Locale): FooterLink[] => [
  ...firmFor(locale),
  { label: locale === "en" ? "DATEV login" : "DATEV-Login", href: routesFor(locale).datevLogin },
  { label: locale === "en" ? "Help centre" : "Hilfecenter", href: routesFor(locale).hilfecenter },
];

const CONTACTS = [
  {
    icon: "/images/footer/icon-phone.svg",
    iconHover: "/images/social/phone.svg",
    label: "(030) 306985-0",
    href: "tel:+49303069850",
    h: 20,
  },
  {
    icon: "/images/footer/icon-mail.svg",
    iconHover: "/images/social/mail.svg",
    label: "email@ahlhoff.de",
    href: "mailto:email@ahlhoff.de",
    h: 20,
  },
  {
    icon: "/images/footer/icon-location.svg",
    iconHover: "/images/social/location.svg",
    label: (
      <>
        Kaiserdamm 31,
        <br />
        14057 Berlin
      </>
    ),
    href: "https://maps.google.com/?q=Kaiserdamm+31,+14057+Berlin",
    h: 20,
  },
];

const SOCIALS = [
  { label: "Facebook", href: SOCIAL.facebook, icon: "/images/footer/facebook.svg", w: 20, h: 20 },
  { label: "LinkedIn", href: SOCIAL.linkedin, icon: "/images/footer/linkedin.svg", w: 20, h: 20 },
  { label: "XING", href: SOCIAL.xing, icon: "/images/footer/xing.svg", w: 16.8148, h: 19.7578 },
];

const legal = (locale: Locale): FooterLink[] => [
  { label: locale === "en" ? "Legal notice" : "Impressum", href: routesFor(locale).impressum },
  { label: locale === "en" ? "Privacy" : "Datenschutz", href: routesFor(locale).datenschutz },
];

// Figma information › hovers (dark bg, 9403:7947): links and contact items turn white/60
const linkClass = "transition-colors hover:text-white/60 focus-visible:text-white/60";

function Column({ title, links, delay, className = "" }: { title: string; links: FooterLink[]; delay: number; className?: string }) {
  return (
    <nav aria-label={title} className={`flex flex-col gap-5 max-md:items-center ${className}`} data-reveal style={revealDelay(delay)}>
      <h2 className="text-label font-bold text-blue-light-new uppercase">{title}</h2>
      <ul className="flex flex-col gap-[10px] text-[15px] leading-[20px] font-light lg:max-xl:text-[14px]">
        {links.map((l) => (
          <li key={l.label}>
            <Link href={l.href} className={linkClass}>
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer({ locale = "de" }: { locale?: Locale }) {
  const en = locale === "en";
  return (
    <footer className="relative bg-dark text-white" data-header-dark>
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-linear-to-b from-blue-light-new/20 to-blue-light-new/0 to-50%" />

      {/* Phones: one centred column. From 1180: equal gaps between the five columns (justify-between), at least 60 (client).
          960 and 660 (client's pick A): the social icons move under the brand text (20 below), so Leistungen gets their column's
          width (960) / the brand's row (660; Kanzlei + Kontakt below, 40 = row gap 20 + their 20 top padding) */}
      <div className="relative container-site grid grid-cols-1 gap-10 pt-[calc(var(--vs)*120px)] pb-[calc(var(--vs)*60px)] max-md:justify-items-center max-md:text-center md:grid-cols-2 md:max-lg:grid-rows-[auto_1fr_auto] md:max-lg:gap-y-5 lg:gap-x-[60px] lg:max-xl:grid-cols-[263px_minmax(0,1fr)_85px_144px] lg:max-xl:grid-rows-[auto_1fr] lg:max-xl:gap-y-5 xl:flex xl:items-start xl:justify-between">
        {/* Brand */}
        <div className="flex max-w-[263px] flex-col gap-5 lg:shrink-0 max-md:w-full max-md:max-w-[460px] max-md:items-center" data-reveal>
          <Link href={routesFor(locale).home} className="flex items-center gap-[14px]" aria-label={en ? "Dr. Ahlhoff GmbH – Home" : "Dr. Ahlhoff GmbH – Startseite"}>
            <span className="grid size-[60px] shrink-0 place-items-center overflow-clip border-2 border-white bg-blue">
              <Image src="/images/footer/logo-mark.svg" alt="" width={56} height={56} />
            </span>
            <span className="flex flex-col gap-[3px] whitespace-nowrap">
              <span className="text-[20px] leading-[20px] font-extrabold uppercase">Dr. Ahlhoff GmbH</span>
              <span className="text-[9px] leading-[11px] tracking-[-0.035em] text-white/60">
                Steuerberatungsgesellschaft Treuhandgesellschaft
              </span>
            </span>
          </Link>
          <p className="text-[14px] leading-[20px] font-light text-white/60">
            {en ? (
              <>
                Tax consultancy and trust company. Strategic tax planning for businesses across Germany, <br className="hidden lg:inline" />
                based in Berlin.
              </>
            ) : (
              <>
                Steuerberatungs- &amp; Treuhandgesellschaft. Strategische Steuergestaltung für Unternehmen -
                deutschlandweit, <br className="hidden lg:inline" />
                mit Sitz in Berlin.
              </>
            )}
          </p>
        </div>

        {/* lg widths = Figma column widths */}
        <Column title={en ? "Services" : "Leistungen"} links={servicesFor(locale)} delay={100} className="md:max-lg:row-span-2 lg:min-w-0 lg:max-xl:row-span-2" />
        <Column title={en ? "The firm" : "Kanzlei"} links={firmLinks(locale)} delay={200} className="md:max-lg:row-start-3 md:max-lg:pt-5 lg:w-[85px] lg:shrink-0 lg:max-xl:row-span-2" />

        {/* Contacts */}
        <div className="flex flex-col gap-5 max-md:items-center md:max-lg:row-start-3 md:max-lg:pt-5 lg:w-[144px] lg:shrink-0 lg:max-xl:row-span-2" data-reveal style={revealDelay(300)}>
          <h2 className="text-label font-bold text-blue-light-new uppercase">{en ? "Contact" : "Kontakt"}</h2>
          <address className="not-italic">
            <ul className="flex flex-col gap-[10px] text-[15px] leading-[20px] font-light max-md:items-center lg:max-xl:text-[14px]">
              {CONTACTS.map((c) => (
                <li key={c.href}>
                  <a
                    href={c.href}
                    className={`group flex items-start gap-[10px] ${linkClass}`}
                    {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {/* hover: icon stroke blue-light-new → white/40 (Figma 9403:7974) — cross-fade to the white
                        variant of the same icon (same geometry, rail asset) at 40% opacity */}
                    <span className="relative shrink-0">
                      <Image
                        src={c.icon}
                        alt=""
                        width={20}
                        height={c.h}
                        className="transition-opacity group-hover:opacity-0 group-focus-visible:opacity-0"
                      />
                      <Image
                        src={c.iconHover}
                        alt=""
                        width={20}
                        height={c.h}
                        className="absolute inset-0 opacity-0 transition-opacity group-hover:opacity-40 group-focus-visible:opacity-40"
                      />
                    </span>
                    <span>{c.href.startsWith("tel:") ? phoneLabel(locale) : c.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </address>
        </div>

        {/* Social */}
        <ul className="flex gap-[10px] md:max-lg:col-start-1 md:max-lg:row-start-2 lg:shrink-0 lg:max-xl:col-start-1 lg:max-xl:row-start-2 xl:flex-col" data-reveal style={revealDelay(400)}>
          {SOCIALS.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={en ? `Dr. Ahlhoff GmbH on ${s.label} (opens in a new tab)` : `Dr. Ahlhoff GmbH auf ${s.label} (öffnet in neuem Tab)`}
                className="grid size-12 place-items-center rounded-pill bg-blue-light-new shadow-button-inset transition-[background-color,box-shadow] hover:bg-red-dark hover:shadow-button-inset-hover focus-visible:bg-red-dark focus-visible:shadow-button-inset-hover"
              >
                <Image src={s.icon} alt="" width={s.w} height={s.h} />
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Bottom bar */}
      <div className="relative border-t border-white/10">
        {/* 960 step and below: copyright as the first row, links as the second, both centred; side by side from 1180 */}
        <div className="container-site flex flex-col gap-4 py-[30px] text-[14px] leading-[20px] font-light text-white/60 max-xl:items-center max-xl:text-center xl:flex-row xl:items-center xl:justify-between xl:gap-8">
          <p>2026 © Dr. Ahlhoff GmbH, Steuerberatungsgesellschaft Treuhandgesellschaft. {en ? "All rights reserved." : "Alle Rechte vorbehalten."}</p>
          <ul className="flex shrink-0 flex-wrap gap-x-[30px] gap-y-2 max-xl:justify-center">
            {legal(locale).map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="transition-colors hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <CookieSettingsButton className="transition-colors hover:text-white" />
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
