@AGENTS.md

# Dr. Ahlhoff GmbH — website

Marketing site for a Berlin tax consultancy (Steuerberatungsgesellschaft). Content language: **German**.
Design source: Figma `kZOl8ugQ4g5ENzvBmTlCsA` ("backup - ahlhoff.de (Copy)"), page "Home page":
- `9403:6347` homepage (1920px desktop canvas), `9403:7681` information (colors, fonts, logos, favicon `9403:7723`, hovers `9403:7734`)
- Sections (homepage `9403:6347`): header `9403:6945`, hero `9403:6888`, ticker `9403:6863`, services `9403:6816`,
  specializations `9403:6732` (+ slides `9403:6328`), about `9403:6649` (+ history `9403:6214`), team `9403:6620`,
  process `9403:6539`, faq `9403:6519` (+ open state `9403:6206`), contact `9403:6413` (+ form `9403:6154`),
  footer `9403:6350`, fixed social `9403:7000`; fixed header (scrolled) `9403:9225`, Leistungen submenu `9403:9413`,
  open form dropdown `9409:10653`
- Node IDs change when the designer re-copies the file — re-run `get_metadata` on `0:1` if an ID 404s.

## Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript** (strict)
- **Tailwind CSS v4** — CSS-first config, no `tailwind.config.*`. All tokens live in `@theme` in `src/app/globals.css`
- **Static export**: `output: "export"` in `next.config.ts` → `npm run build` writes to `out/`
  - No server features: no Route Handlers, Server Actions, `cookies()`/`headers()`, ISR, middleware
  - `cacheComponents` / PPR are incompatible with export — do not re-enable
  - Images: custom loader (`src/lib/image-loader.ts`) + `scripts/optimize-images.mjs` (predev / prebuild, sharp) → WebP variants in
    `public/_img/<path>-<width>.webp` (git-ignored) for the widths in `image-widths.mjs`; new photos in public/images are picked up automatically
  - SEO: `app/sitemap.ts`, `app/robots.ts` (force-static), `metadataBase` + shared Open Graph image `public/og.jpg` in the root layout,
    schema.org `AccountingService` JSON-LD (`FirmJsonLd`); site URL in `lib/firm.ts` (`SITE_URL`)
- Next 16 differs from older versions — check `node_modules/next/dist/docs/` before using an unfamiliar API

## Commands

```bash
npm run dev     # dev server
npm run build   # static export → out/
npm run lint    # eslint
npx serve out   # preview the export
```

Don't run `npm run build` while `npm run dev` is running — they share `.next/` and the build can ship stale CSS.
If CSS changes (e.g. `globals.css` tokens) don't show up, stop dev, `rm -rf .next`, restart.

## Folder structure

```
src/
  app/
    layout.tsx        # fonts (next/font), <RevealObserver />, data-js flag script
    page.tsx          # home: composes section components
    globals.css       # @theme tokens, base styles, container-site utility, reveal styles
  components/         # one component per file, PascalCase (Header.tsx, Hero.tsx, …)
  lib/                # small helpers (reveal.ts)
public/
  images/<section>/   # assets exported from Figma, kebab-case names (images/hero/team.png)
```

New page sections go to `src/components/<SectionName>.tsx` and are composed in `src/app/page.tsx`.

## Design tokens (`@theme` in globals.css)

Always use tokens; no hard-coded hex colors or font stacks in components.

| Token | Value | Use |
|---|---|---|
| `blue` | `#2D5FA8` | primary accent, links, active nav |
| `blue-light-new` | `#5E8ED5` | secondary accents, link hover on dark |
| `dark` | `#1B2C47` | default text color, dark surfaces |
| `red` | `#AC2B54` | primary CTA |
| `red-dark` | `#8E0D36` | hover: red & blue buttons, arrow pills, LinkedIn/social circles, outline buttons (text/border) |
| `gray` / `light` | `#F5F7FA` / `#EEF2F9` | section backgrounds |
| `green` | `#34C759` | "online" status dot of the article contact card (client's request, not in Figma) |
| `white`, `black` | | |

The default Tailwind palette is **disabled** (`--color-*: initial`) — only the colors above exist.
Opacity via modifiers: `text-dark/60`, `bg-blue/80`, `border-white/20`.

Fonts (Google Fonts via `next/font/google` in `layout.tsx`):
- `font-sans` → **Hanken Grotesk** (variable; 300/400/700/800 used) — body/UI, default on `<body>`
- `font-display` → **Barlow Condensed** 700 — headlines (uppercase)

Type scale (size / line-height / tracking baked in):
`text-display` (fluid → 100/90, −0.05em) · `text-h2` (fluid → 70/70, −0.05em) · `text-h4` 24/30 −0.05em · `text-logo` 22/22 · `text-lead` 18/26 ·
`text-body` 16/20 · `text-label` 14/20 +0.05em · `text-caption` 10/12 −0.04em

Other: `container-site` — stepped width like alexandersamar.com, on Tailwind's default breakpoints: 1420 (≥1536, `2xl`) →
1180 (≥1280, `xl`) → 960 (≥1024, `lg`) → 660 (≥768, `md`) → full width − 40px; `--site-w` holds the current width,
`--s` = `--site-w`/1420. Section rhythm: vertical section paddings = Figma value × `--vs` (Figma 120 → 120 / 100 / 100 / 80 / 60 on
1420 / 1180 / 960 / 660 / phones), heading → content gap `--hg` = 60 on 1420/1180, 40 below — e.g. `pt-[calc(var(--vs)*120px)]`,
`gap-(--hg)`; the hero has its own spacing. Text sizes scale with `--ts` (= `--s`, but the 960 value on the 660 step, so tablet texts
match the 960 step); scaled text classes start at `md:` and use `var(--ts)`. Layout switches use the same breakpoints, so content width and layout always change together
(no `min-[1500px]:`-style px variants — they also sort before named breakpoints and lose to them). `h-header` (110px),
`rounded-pill` (60px), `backdrop-blur-glass` (Figma "blur 30"), `shadow-button-inset`, `shadow-3`, `ease-out-soft`.

When Figma introduces a new color/size, add it to `@theme` first, then use it.

`blue-light`, `dark-blue`, `dark-blue-2` were removed from the Figma palette — don't use them.

Hovers (Figma information › hovers `9403:7734`): red/blue pills → `bg-red-dark` + `shadow-button-inset-hover` (inner shadow
flipped to light-from-below); in red buttons the ↗ arrow turns into → (rotate + cross-fade to the exact Figma export);
outline pills → `red-dark` text/icon, `border-red-dark/40`, `bg-red-dark/5`, → turns into ↘; links on dark → `blue-light-new`;
ticker items / links on blue → `white/40`. Pill buttons with the phone icon: the icon "rings" on hover (`animate-ring`, client's pick); on blue (CTA banner) the stroke goes white/60. Re-check by diffing standard vs hover columns via the Plugin API (`use_figma`).

Borders/lines that are 1px at 1420 stay 1px on every step — never scale a stroke with `--s` or a scaled SVG; corner
frames on photos use `CornerFrame` (CSS borders, arm length scales). Effects: `get_design_context` sometimes reports gradient strokes as solid — read strokes/fills/effects via `use_figma`
when exactness matters. Figma strokes are INSIDE (box size unchanged): use 1px-less padding with a CSS border, or
`stroke-gradient-blue` (the card stroke blue 60%→20%, a `::before` overlay; element needs `relative`).
Blur: Figma background blur R → `backdrop-filter: blur(R/2)` (`backdrop-blur-glass` = 30); layer blur R → `blur(R/2)`.
`backdrop-filter` only blurs up to the nearest "backdrop root" — an ancestor with `will-change: opacity/transform`,
`filter`, `opacity < 1`, `mask`, `clip-path` or its own `backdrop-filter`. Revealed `[data-reveal]` wrappers drop
`will-change` for this reason; don't put blurred elements inside such ancestors.
Transitions: one smoothness for all hovers — `--default-transition-duration` (300ms) + `--default-transition-timing-function`
(`ease-out-soft`) in `@theme`. Use `transition-*` without `duration-*`/`ease-*` for hovers; gradients can't be
transitioned, so fade a `::before` layer instead.
Header: only the full-width bar has a background/blur (the 1420 content box has none, by the designer's decision).

## Shared components

- `SectionHeading` — every section title (eyebrow `01 — LABEL`, H2, intro). Props: `id` (for `aria-labelledby`), `number`, `eyebrow`, `title`, `intro`, `align`, `tone="dark"` on dark backgrounds.
  Accent words in the H2: `<span className="text-blue">`.
- `Button` — pill link with arrow. `variant="primary"` | `"outline"`, `size="md"` (60px, hero CTAs; primary hovers to dark-blue)
  | `"sm"` (50px "Mehr erfahren"; primary hovers to blue). For `<button>` elements use `buttonClassName(variant, size)` + `<ButtonArrow />`.
- Page background: `body` has `bg-light` + the Figma brick pattern (`public/images/ui/pattern.svg`, 60×80 vector tile, 1px lines). Sections are
  transparent unless Figma gives them their own surface (hero, ticker, about, footer). `body` has `overflow-x: clip` so
  `data-reveal="left|right"` offsets never cause horizontal scroll.
- Shared icons live in `public/images/ui/`.
- Two languages (built 2026-10-26): German at `/`, English under `/en/` with English URLs (`/en/about/`, `/en/contact/`,
  `/en/services/<en-slug>/`, `/en/blog/<en-slug>/`, `/en/blog/page/<n>/`, `/en/legal-notice/`, `/en/privacy/`, `/en/help-center/`).
  `lib/i18n.ts`: `Locale`, DE ↔ EN slug pairs (`SERVICE_SLUGS`, `BLOG_SLUGS`) and `alternatePath` (the flag links to the same
  page in the other language). Server components take a `locale` prop (default "de"); client components read it from the path
  (`useLocale`, lib/use-locale.ts). Routes per language: `routesFor` / `servicesFor` / `articleFor` … in lib/routes.ts.
  English content: `lib/services-content-en.ts`, `lib/blog-en.ts` (same order as German — pairs share the index), legal pages
  in `content/en/` (courtesy translation, German binding). Pages with lots of copy have a shared body in `components/pages/`
  (About, Contact, Article, NotFound). Every page sets `alternates` (canonical + hreflang); sitemap lists both languages.
  The one root layout says lang="de"; an inline script switches <html lang> to "en" on /en/ pages. Blog categories stay German
  in the data (filter keys), labels via `categoryLabel`. English copy: British spelling, written by us — to be reviewed by the client.
- Page URLs live in `src/lib/routes.ts` (`ROUTES`, `SERVICES` — the 7 services in Leistungen-block order, `FIRM`). Header nav, the Leistungen submenu, the
  ticker and the footer link to separate pages (`/ueber-uns/`, `/leistungen/<slug>/`, …) — not to `#section` anchors;
  specializations have no pages (client): their "Beratung anfragen" buttons scroll to `#kontakt`. In-page anchors are only for CTAs (`#kontakt`) and Leistungen (`#leistungen`): there is no overview page (it duplicated the homepage) —
  `ROUTES.leistungen` = `/#leistungen` (nav, breadcrumbs, "Alle Leistungen"); the nav item is active on the service pages via `match: SERVICE_BASE`.
- Homepage texts = the client's document v3.1 (`ahlhoff_homepage_v3.1_texte_LH.docx`, applied 2026-10-23): 7 services (new
  "Betriebswirtschaftliche Beratung" + its page; the second photo tile gone), hero facts Digitale Kanzlei / Seit 1981 (no Google rating
  anywhere — client), About "Tradition trifft Zukunft", 1981 / 40+ / 500+ / 15, no 2005 milestone, team roles "Geschäftsführer" /
  "Gründer" (order Karsten, Lars, Hans-Jürgen), Spezialgebiete text left / photo right, contact form starts with the Unternehmen /
  Privatperson switch (pill with a sliding thumb) — the fields below change with it. Sub-pages follow these facts.
- Sub-pages (not in Figma — built from the homepage's language; the homepage itself stays untouched):
  `/ueber-uns/`, `/leistungen/[slug]/` (`ServicePage`, content in `lib/services-content.ts`: `SERVICE_PAGES` + `SERVICE_EXTRAS`), `/kontakt/`,
  `/impressum/`, `/datenschutz/` (`LegalPage`), `/blog/` (`BlogIndex` + `BlogArchive` category filter) + `/blog/[slug]/` (content in
  `lib/blog.ts` — 14 placeholder articles). Blog paging (client's pick): 7 per page (feature + 6 cards),
  static `/blog/seite/<n>/` (`blogPage()`), variant 2 below the grid (one white pill, round numbers, 1 … n); with a category filter the matches page in place.
  Über uns approved (client): homepage `Hero` with its own texts, the Figma photo pair (`photos="about"`) and firm facts in the
  blue bar (Kammer / HRB / DATEV / 4 Sprachen, own icons in images/ueber-uns/); personal address of Karsten Ahlhoff as a
  quote; the dark About block without intro (`intro={false}`) → `HistoryZigzag` (K2 cards, interlocked, CTA below); value
  cards; Team; Contact. No office gallery (no photos).
  Blog page approved (client): cards — line + "Weiterlesen" + the outline buttons' arrow at the bottom, excerpt max 3 lines, short date
  (`formatDateShort`, "18. Sept. 2026"), photo curtain entrance; feature — photo / text 50 : 50, the team photos' cut corner (top left) with the blue plate,
  card surface only behind the text, texts top / button bottom; pagination circles 36 on phones. Team has no page: `ROUTES.team` = `/ueber-uns/#team`.
  404: `app/not-found.tsx` (every unmatched URL → `out/404.html`, Next adds noindex) — big 404 in the `CornerFrame`, texts like the
  Blog & News header, 40 to the 404 and to the buttons (client's pick).
  Two first-screen types (client's choice, modelled on the Zypern / BeKa / immobilien-nagel Figma files):
  `PageHero` — large, for landing pages (Leistungen, service pages; Über uns uses the homepage `Hero` itself with props — client's pick): homepage hero background, text + framed
  photo, `InfoBar` (the hero's blue facts bar, shared with the homepage); `PageHeader` — compact, centred title on the
  brick pattern (Kontakt, Blog, Impressum, Datenschutz): top = the homepage hero's (110/140/190/210), title → content
  `--hg`, the next block starts with no top padding. Sub-pages also get the Figma "subpage" top shadow (`body:has(main.subpage)`).
  Spacing rule on every page = the homepage's: light → light sections 120 × `--vs` in total (60 + 60, or 120 + 0), after a
  coloured block 120, last block → footer 120 (`CtaBanner` has pb 120); `Specializations nextLight` when a light section follows.
  Sizes only from the homepage scale (card titles 18/24 → 20/26, card text 16/26, quotes 18/28 → 20 → 22/32, names, 13/18 roles);
  `<Prose>` (`.prose-site` typography: 16/26 text, H2 on `text-h3`) spaces long text with flex gaps — sections per H2 60 apart (40 on 660 / phones), blocks 20, 30 before H3. Spacing everywhere with `gap`, not margins (client's rule). Measure with a script, not by eye. Breadcrumbs only on deep
  pages (service page, article). Eyebrows on sub-pages: `— LABEL` (SectionHeading always draws the dash; the number only on the homepage).
  Building blocks: `PageShell`, `CtaBanner`, `ArticleCard` / `ArticleFeature`, `ContactPerson` (large / compact),
  `ContactStrip`, `TocNav` (sticky "Inhaltsübersicht", Datenschutz + articles), `ShareBar`, `Prose` (long-form text), `CARD` (`lib/styles.ts`, the card surface). Impressum = grid of cards; service FAQs in `SERVICE_FAQ`.
  Service pages (client-approved structure after the competitor review): hero (H1 with the title's end in blue) → Für wen (intro +
  4 typical occasions) → Leistungsumfang (cards with an existing site icon, else an empty ring until new icons come; phone slider) →
  Ablauf (the service's own 5 steps in `Process`) → FAQ (6, incl. fees per StBVV) → Fachartikel (3 blog cards, phone slider) →
  contact form → Weitere Leistungen (homepage Leistungen cards via `ServicesCards`, last block). One photo per service in images/services/<slug>.jpg.
  Homepage sections are reused with `number={null}` (no `01 —` eyebrow numbers); the Services cards ("Mehr erfahren") always link to the service pages.
  Dynamic routes: `generateStaticParams` + `dynamicParams = false` (static export).
- In-page anchors (`#kontakt`, `#leistungen`): `AnchorScroll` (layout) — 700ms swing scroll that stops with the block's top
  right under the fixed header (its compact height), URL untouched so repeated clicks scroll again (like alexandersamar.com).
- Logo click: goes home; on the home page it reloads (no scroll animation — `scrollRestoration = "manual"` + reload).
- Nav active state (blue + underline ON the header's bottom line — client, Figma 9403:6945; the Leistungen panel hangs from that line too, `navLineTop`; `aria-current="page"`, no hover) = the current PAGE, from `usePathname()`:
  "Startseite" on the locale home; `#section` anchors are never active; future pages match by path prefix.
- Header is always `position: fixed`; at `scrollY > 0` it switches to the compact "fixed header" state (110 → 80px,
  `bg-light/80` + blur, 0.2s transition), like alexandersamar.com. Leistungen submenu: `HeaderSubmenu.tsx`.
  Header gaps (nav items, phone · languages · burger): 40 from 1536 (2xl), 30 below (to the burger's LINES — the 44px
  button has `-mx-[10px]`, so its lines also sit on the container edge). Burger (client's pick, variant 9): two 24px lines, hover slides them apart, open → X.
- Form dropdowns: `FormSelect.tsx` (custom accessible combobox/listbox, value via hidden input). Focused fields:
  white/10 fill + white/40 border (Figma "form - step 2" e-mail field).
- Cursor: a base rule in globals.css gives every interactive element `cursor: pointer` (Tailwind preflight resets
  buttons to `default`) — don't add `cursor-pointer` per component.
- Favicon: `src/app/icon.svg` (from Figma `7459:314`) + generated `favicon.ico` / `apple-icon.png` (RGBA PNGs — Next rejects RGB inside ICO).

- Team (`TeamCards`): row of 3 from xl, below a strip slider (2 per view on lg, 1 below), 10px gaps everywhere.
- Sliders: Spezialgebiete, About timeline and (phones only) Leistungen cards (`ServicesCards`) share the slide motion of
  `SlideMotion.tsx` (`*_MOBILE` variants = `max-md:` only) and all react to a horizontal swipe (> 50px). `CarouselNav` =
  prev / dots / next in the Spezialgebiete look.
- `CookieNotice` (in layout, site-wide) — small card bottom-left (client's pick: variant 6 "crumbs"): rises in 1.2s after
  load, crumbs fall from `images/ui/cookie.svg`; "Alle akzeptieren" / "Nur notwendige" stored via `@/lib/consent`
  (localStorage `ahlhoff-consent`). Animations `animate-cookie-in|out|crumb` in `@theme`.
  Footer "Cookie-Einstellungen" (`CookieSettingsButton`) resets all choices (`resetConsent`) and reopens the notice.
- `/hilfecenter/` (client's brief, footer "Kanzlei" column under DATEV-Login): `PageHeader` + the fragdeinekanzlei.de iframe
  (`HelpCenterFrame`), consent-gated like the map (`helpAllowed` / `allowHelp`, same switch card). The provider only allows
  framing on https parents (CSP `frame-ancestors https:`), so on http://localhost the iframe stays blank — expected.
- Hero parallax (client's pick, homepage + Über uns): `HeroParallax` moves the framed office photo and the team cut-out (`data-parallax`) together, 10 % slower than the page; desktop (lg+) only, off with reduced motion.
- `ContactMap` — interactive vector map: MapLibre GL + OpenFreeMap style "liberty" (free, no API key), our Figma pin as a
  `Marker` element, "Route planen" → Google Maps directions. Lazy-loaded near the viewport; a light surface with our pin is the
  loading placeholder; if the map fails, the static Figma map (`images/contact/map.jpg`) is shown under the pin. MapLibre's worker is served from `public/vendor/` (copied by `scripts/copy-maplibre-worker.mjs`
  in `predev`/`prebuild`, git-ignored) because Turbopack can't bundle it. Consent-gated (DSGVO): nothing loads from
  openfreemap.org until "Alle akzeptieren" in `CookieNotice` or the map's own switch card ("Externe Inhalte erlauben",
  client's pick: variant 7) over the blurred static map; both via `@/lib/consent` (`mapAllowed`, `allowMap`, `CONSENT_EVENT`).

## Conventions

- **Images**: always `next/image` (`<Image>`), files in `public/images/…`. Decorative → `alt=""`.
  Above-the-fold images get `priority`. `fill` images need a positioned parent and a `sizes` prop.
  Keep Figma SVG assets as files; do not inline or redraw them, and keep their intrinsic `width`/`height`.
  Downscale photos before committing (≤2048px long edge; JPEG for opaque photos, PNG only when alpha is needed).
- **Fonts**: only via `next/font` — never `<link>` to Google Fonts or `@import url(...)`.
- **Reveal animations** (modelled on onyx-chauffeurservice): add `data-reveal` — `up` (default, 28px), `down`, `left`/`right`
  (64px "drive", 1.2/1.6s), `fade`, `zoom`, `curtain` (photos: a blue panel slides off while the image settles from 118%;
  put it on the positioned/clipped photo wrapper). Stagger with `style={revealDelay(100)}` from `@/lib/reveal`
  (nested curtains inherit the parent's delay). One-shot `RevealObserver` (threshold .12, bottom margin −6%) sets
  `data-revealed`; elements that come into view through a window resize (reflow, no scroll) skip the entrance. Easing everywhere: `ease-out-soft` = cubic-bezier(.22,1,.36,1). Styles only apply with `html[data-js]`,
  disabled under `prefers-reduced-motion`. Specializations slider: direction-aware drive + staggered content + photo sweep.
- FAQ accordion: native `<details name>` + `.accordion` (globals.css); the whole card toggles (`FaqCardToggle`, not only the summary): height animates via `::details-content` +
  `interpolate-size: allow-keywords`; answer fades/rises, arrow states cross-fade. Unsupported browsers open instantly.
- Scrollbar: thin custom scrollbar in globals.css (5px, `light` track, `blue` thumb, `red-dark` on hover).
- **Client components** only where interactivity is needed (`"use client"`: Header menu, RevealObserver).
  Sections are server components by default.
- **Layout**: translate Figma absolute positioning into flex/grid; desktop matches the 1920px canvas.
  Responsive = stepped containers (see `container-site`): on the desktop steps (1180, 960) a section is an evenly scaled
  copy of the design — multiply large sizes by `--s`, e.g. `lg:min-h-[calc(var(--s)*1110px)]`,
  `lg:text-[calc(var(--s)*100px)]`; keep small text readable (`max(18px, calc(var(--s)*24px))`, body/buttons unscaled).
  Below `lg` sections use their own stacked mobile layout. No horizontal scroll down to 360px. Nav → burger below `xl`.
  All sections are adapted this way. Font sizes are rounded to whole px, line-heights to even px (`round(…, 2px)`).
- Accessibility: semantic landmarks (`header`, `nav`, `main`, `section` with `aria-labelledby`), `aria-current`
  on the active nav link, `aria-expanded` on toggles, visible text for all links/buttons (or `aria-label`).
- Path alias: `@/*` → `src/*`.
- Quotation marks in German copy: German „…“ (client's pick) — not “…” or straight "…".
