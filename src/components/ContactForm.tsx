"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { buttonClassName, ButtonArrow } from "@/components/Button";
import FormSelect from "@/components/FormSelect";
import { useLocale } from "@/lib/use-locale";

/** Address the request is sent to (shown in the contact section). */
const CONTACT_EMAIL = "email@ahlhoff.de";

const REQUEST_TYPE = ["einmaliges Anliegen", "langfristige Zusammenarbeit"];
// two per row from md; the long "Einkommensteuererklärung" (227px with its box) goes last, on its own full row, so the
// others fit two-up even in the 1180 / 960 columns (215 / 180px per cell). Figma order differs (it is 3rd there).
const SERVICES = ["Finanzbuchhaltung", "Lohnbuchhaltung", "Erstellung von Jahresabschlüssen", "steuerliche Beratung", "Einkommensteuererklärungen"];
/** Figma shows "Gehälter" pre-checked */
const SERVICES_DEFAULT = ["Lohnbuchhaltung"];

/** field labels: 14/20 (Figma update; the services legend and privacy text stay 14/24) */
const LABEL = "text-[14px] leading-5 text-white";
// Figma padding 20/30 includes the 1px inside stroke → 29px + border. Chrome draws Hanken 16px text 1px higher
// than Figma, so the top/bottom padding is 20/18 instead of 19/19 (same 60px height).
// Phones: 50 high like the phone buttons (15/13, same 1px correction).
// Focus = Figma "active" field (e-mail in 9403:6154): fill white/10, stroke white/40, typed text white.
const FIELD =
  "w-full border border-white/20 bg-white/20 px-5 pt-5 pb-[18px] text-body font-light text-white backdrop-blur-glass outline-none transition-[background-color,border-color] placeholder:text-white/80 hover:border-white/40 focus:border-white/40 focus:bg-white/10 max-md:pt-[15px] max-md:pb-[13px] md:px-[29px]";
// phones: 16/20, 50 high like every other button on phones (hero, Kooperationsschritte, CTA banner)
const SUBMIT = `${buttonClassName()} w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white max-md:text-[16px] max-md:leading-[20px]`;

/*
 * v3.1 (comments of K. Ahlhoff / Dr. Hemling): the visitor first picks "Unternehmen" or "Privatperson" (replaces the
 * status question); the fields then differ — company: legal form + revenue, private: income types + income; the request
 * type and the services stay for both. Option lists from the comments (income types: the German Einkunftsarten).
 */
type Kind = "unternehmen" | "privat";
const KIND_LABEL: Record<Kind, string> = { unternehmen: "Unternehmen", privat: "Privatperson" };
const REQUEST = {
  label: "Haben Sie eine einmalige Anfrage oder interessieren Sie sich für eine langfristige Zusammenarbeit?",
  name: "anfrage",
  options: REQUEST_TYPE,
};
const SELECTS_BY_KIND: Record<Kind, { label: string; name: string; options: string[] }[]> = {
  unternehmen: [
    { label: "Welche Rechtsform hat Ihr Unternehmen?", name: "rechtsform", options: ["GmbH", "UG (haftungsbeschränkt)", "KG", "GbR", "OHG"] },
    {
      label: "Wie hoch ist Ihr Jahresumsatz?",
      name: "umsatz",
      options: ["bis 300.000 €", "300.000 – 600.000 €", "600.000 € – 1 Mio. €", "1 – 5 Mio. €", "über 5 Mio. €"],
    },
  ],
  privat: [
    {
      label: "Welche Einkunftsarten haben Sie?",
      name: "einkuenfte",
      options: [
        "Nichtselbständige Arbeit",
        "Selbständige Arbeit",
        "Gewerbebetrieb",
        "Vermietung und Verpachtung",
        "Kapitalvermögen",
        "Sonstige Einkünfte",
      ],
    },
    { label: "Wie hoch ist Ihr Jahreseinkommen (ca.)?", name: "einkommen", options: ["bis 100.000 €", "100.000 – 200.000 €", "über 200.000 €"] },
  ],
};

/** English copy of the form (same field names; the values in the e-mail are the English labels) */
const KIND_LABEL_EN: Record<Kind, string> = { unternehmen: "Company", privat: "Private individual" };
const SERVICES_EN = ["Financial accounting", "Payroll accounting", "Annual financial statements", "Tax advice", "Income tax returns"];
const REQUEST_EN = {
  label: "Do you have a one-off request or are you interested in a long-term collaboration?",
  name: "anfrage",
  options: ["One-off request", "Long-term collaboration"],
};
const SELECTS_BY_KIND_EN: Record<Kind, { label: string; name: string; options: string[] }[]> = {
  unternehmen: [
    { label: "What is the legal form of your company?", name: "rechtsform", options: ["GmbH", "UG (haftungsbeschränkt)", "KG", "GbR", "OHG"] },
    {
      label: "What is your annual turnover?",
      name: "umsatz",
      options: ["up to €300,000", "€300,000 – €600,000", "€600,000 – €1 million", "€1 – 5 million", "over €5 million"],
    },
  ],
  privat: [
    {
      label: "What types of income do you have?",
      name: "einkuenfte",
      options: ["Employment", "Self-employment", "Business income", "Rental and leasing", "Capital income", "Other income"],
    },
    { label: "What is your approximate annual income?", name: "einkommen", options: ["up to €100,000", "€100,000 – €200,000", "over €200,000"] },
  ],
};

const COPY = {
  de: {
    kinds: KIND_LABEL, services: SERVICES, request: REQUEST, selects: SELECTS_BY_KIND,
    title: "Rückruf anfragen", subtitle: "Wir rufen Sie zu Ihrem Wunschtermin zurück.", progress: "Fortschritt",
    step: "Schritt", of: "von", step1: "Ihre Situation", step2: "Ihre Kontaktdaten", askingAs: "Sie fragen an als:", askingAsAria: "Sie fragen an als",
    servicesLegend: "Welche Dienstleistungen werden angefragt?", next: "Nächster Schritt", name: "Vorname & Nachname*", namePh: "Ihr Name",
    emailPh: "name@unternehmen.de", message: "Nachricht", messagePh: "Worum geht es?", privacyBefore: "Ich habe die", privacy: "Datenschutzerklärung",
    privacyAfter: "gelesen und akzeptiere diese.", privacyHref: "/datenschutz/", submit: "Rückruf anfragen", back: "Vorheriger Schritt",
    sent: `Vielen Dank! Ihr E-Mail-Programm wurde geöffnet – bitte senden Sie die Nachricht an ${CONTACT_EMAIL} ab.`,
    mail: { subject: "Rückrufanfrage", as: "Anfrage als", type: "Art der Anfrage", services: "Angefragte Leistungen", message: "Nachricht" },
  },
  en: {
    kinds: KIND_LABEL_EN, services: SERVICES_EN, request: REQUEST_EN, selects: SELECTS_BY_KIND_EN,
    title: "Request a callback", subtitle: "We will call you back at a time that suits you.", progress: "Progress",
    step: "Step", of: "of", step1: "Your situation", step2: "Your contact details", askingAs: "You are enquiring as:", askingAsAria: "You are enquiring as",
    servicesLegend: "Which services are you interested in?", next: "Next step", name: "First & last name*", namePh: "Your name",
    emailPh: "name@company.com", message: "Message", messagePh: "What is it about?", privacyBefore: "I have read and accept the", privacy: "privacy policy",
    privacyAfter: ".", privacyHref: "/en/privacy/", submit: "Request a callback", back: "Previous step",
    sent: `Thank you! Your e-mail program has opened — please send the message to ${CONTACT_EMAIL}.`,
    mail: { subject: "Callback request", as: "Enquiry as", type: "Type of enquiry", services: "Services requested", message: "Message" },
  },
};

type Step = 1 | 2;

/** White → arrow (svg is 15.81×14.12 incl. stroke overflow, placed in a 14×12 slot as in Figma) */
function RightArrow({ className = "" }: { className?: string }) {
  return (
    <span className={`relative h-[12px] w-[14px] shrink-0 ${className}`}>
      <Image
        src="/images/contact/arrow-right-white.svg"
        alt=""
        width={15.8107}
        height={14.1213}
        className="absolute top-[-1.06px] left-[-0.75px] max-w-none"
      />
    </span>
  );
}

function StepConnector({ dim }: { dim: boolean }) {
  return (
    <li aria-hidden className={`flex min-w-0 flex-1 items-center transition-opacity ${dim ? "opacity-40" : ""}`}>
      <Image src="/images/contact/step-line.svg" alt="" width={121.5} height={1.5} className="h-[1.5px] min-w-0 flex-1" />
      <RightArrow />
    </li>
  );
}

function StepBadge({ n, active }: { n: number; active: boolean }) {
  return (
    <span
      aria-hidden
      className={`grid size-10 shrink-0 place-items-center rounded-pill text-lead leading-5 font-bold tracking-[-0.05em] transition-colors ${
        active ? "bg-blue text-white shadow-button-inset" : "border border-white/20 bg-blue text-white/40"
      }`}
    >
      {String(n).padStart(2, "0")}
    </span>
  );
}

function Field({ label, children }: { label: ReactNode; children: (id: string) => ReactNode }) {
  const id = useId();
  return (
    <div className="flex flex-col gap-[10px]">
      <label htmlFor={id} className={LABEL}>
        {label}
      </label>
      {children(id)}
    </div>
  );
}

/** Square checkbox: native input (visually hidden) + Figma "check" box */
function Checkbox({
  name,
  value,
  defaultChecked,
  required,
  children,
}: {
  name: string;
  value?: string;
  defaultChecked?: boolean;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <label className="group/check flex cursor-pointer items-start gap-[10px]">
      <input
        type="checkbox"
        name={name}
        value={value}
        defaultChecked={defaultChecked}
        required={required}
        className="peer sr-only"
      />
      {/* checked: check.svg brings its own white/20 square, so the span's fill is dropped to avoid doubling it */}
      <span className="relative size-6 shrink-0 bg-white/20 max-md:size-5 transition-colors group-hover/check:bg-white/30 peer-checked:bg-transparent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-white peer-checked:[&>img]:block">
        <Image src="/images/contact/check.svg" alt="" width={24} height={24} className="absolute inset-0 hidden size-full" />
      </span>
      {children}
    </label>
  );
}

/**
 * Two-step callback form (Figma "form" 9403:6456 / step 2 in off-canvas "form - step 3" 9403:6154).
 * Static export → no server: the submit composes a mailto: link.
 */
export default function ContactForm() {
  const c = COPY[useLocale()];
  const [step, setStep] = useState<Step>(1);
  const [sent, setSent] = useState(false);
  /** name of the open dropdown — only one list is open at a time */
  const [openSelect, setOpenSelect] = useState<string | null>(null);
  const [kind, setKind] = useState<Kind>("unternehmen");
  const selects = [...c.selects[kind], c.request];
  const step1Ref = useRef<HTMLFieldSetElement>(null);
  const step2Ref = useRef<HTMLFieldSetElement>(null);
  const titleId = useId();

  function goTo(next: Step) {
    if (next === 2) {
      // validate step 1 before moving on
      const fields = step1Ref.current?.querySelectorAll<HTMLInputElement>("input") ?? [];
      for (const f of fields) if (!f.reportValidity()) return;
    }
    setOpenSelect(null);
    setStep(next);
    // move focus into the newly shown step
    requestAnimationFrame(() => {
      const target = next === 1 ? step1Ref.current : step2Ref.current;
      target?.querySelector<HTMLElement>('[role="combobox"], input:not([type="hidden"]), textarea')?.focus();
    });
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const services = data.getAll("leistungen").map(String);

    const body = [
      `Name: ${get("name")}`,
      `E-Mail: ${get("email")}`,
      "",
      `${c.mail.as}: ${c.kinds[kind]}`,
      ...c.selects[kind].map((f) => `${f.label} ${get(f.name)}`),
      `${c.mail.type}: ${get("anfrage")}`,
      `${c.mail.services}: ${services.length ? services.join(", ") : "–"}`,
      "",
      `${c.mail.message}:`,
      get("nachricht") || "–",
    ].join("\n");

    // TODO: replace the mailto fallback with a real form endpoint (e.g. a form service or
    // a serverless function) — the site is a static export and has no server to POST to.
    const href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      `${c.mail.subject} – ${get("name")}`,
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
    setSent(true);
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-labelledby={titleId}
      className="flex flex-col gap-5 bg-blue px-[30px] py-10 backdrop-blur-glass md:px-10 xl:p-[60px]"
    >
      <div className="flex flex-col gap-[10px]">
        <h3 id={titleId} className="font-display text-h3 font-semibold text-white">
          {c.title}
        </h3>
        {/* top-px: Chrome draws Hanken 16px 1px higher than Figma */}
        <p className="relative top-px text-body leading-[26px] tracking-[-0.03em] text-white/60">
          {c.subtitle}
        </p>
      </div>

      {/* Step line: 60px high incl. the 1px borders (Figma strokes sit inside the frame) */}
      <ol aria-label={c.progress} className="flex items-center gap-3 border-y border-white/10 py-[9px] sm:gap-5">
        <li aria-current={step === 1 ? "step" : undefined} className="shrink-0">
          <StepBadge n={1} active={step === 1} />
          <span className="sr-only">{c.step} 1: {c.step1}</span>
        </li>
        <StepConnector dim={false} />
        <li aria-hidden className="relative top-px shrink-0 text-body leading-[26px] tracking-[-0.03em] whitespace-nowrap text-white/40">
          <span className="font-semibold text-white">{c.step} {step}</span> {c.of} 2
        </li>
        <StepConnector dim={step === 1} />
        <li aria-current={step === 2 ? "step" : undefined} className="shrink-0">
          <StepBadge n={2} active={step === 2} />
          <span className="sr-only">{c.step} 2: {c.step2}</span>
        </li>
      </ol>
      <p className="sr-only" aria-live="polite">
        {c.step} {step} {c.of} 2
      </p>

      {/* Step 1 */}
      <fieldset ref={step1Ref} hidden={step !== 1} className="flex flex-col gap-5">
        <legend className="sr-only">{c.step} 1 {c.of} 2: {c.step1}</legend>
        {/* v3.1: company or private person — client's pick U3: a pill with a white slider that moves under the choice;
            changes the fields below */}
        <div className="flex flex-col gap-[10px]">
          <p className={LABEL}>{c.askingAs}</p>
          <div role="radiogroup" aria-label={c.askingAsAria} className="relative grid grid-cols-2 rounded-pill border border-white/20 bg-white/10 p-1">
            <span
              aria-hidden
              className={`absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-pill bg-white shadow-3 transition-transform ${kind === "privat" ? "translate-x-full" : ""}`}
            />
            {(Object.keys(c.kinds) as Kind[]).map((k) => (
              <button
                key={k}
                type="button"
                role="radio"
                aria-checked={kind === k}
                onClick={() => {
                  setKind(k);
                  setOpenSelect(null);
                }}
                className={`relative z-10 py-[10px] text-body font-bold transition-colors max-md:py-[7px] ${kind === k ? "text-blue" : "text-white/80 hover:text-white"}`}
              >
                {c.kinds[k]}
              </button>
            ))}
          </div>
        </div>
        {selects.map((f) => (
          <FormSelect
            key={`${kind}-${f.name}`}
            {...f}
            open={openSelect === f.name}
            onOpenChange={(o) => setOpenSelect((cur) => (o ? f.name : cur === f.name ? null : cur))}
            labelClassName={LABEL}
            fieldClassName={FIELD}
          />
        ))}
        <fieldset className="flex flex-col gap-[10px]">
          <legend className="mb-[10px] text-[14px] leading-6 text-white">{c.servicesLegend}</legend>
          <div className="grid gap-[10px] md:grid-cols-2">
            {c.services.map((s, i) => (
              <div key={s} className={i === c.services.length - 1 ? "md:col-span-2" : undefined}>
                <Checkbox name="leistungen" value={s} defaultChecked={SERVICES_DEFAULT.includes(SERVICES[i])}>
                  {/* 1420: Figma centres the 20px text on the 24px box (+2px), +1px for Chrome's higher Hanken 16px;
                      1180 and below 14/24 — the line is as tall as the box (+1px for Chrome) */}
                  <span className="mt-px text-[14px] leading-6 font-light text-white/80 max-md:mt-0 max-md:leading-5 2xl:mt-[3px] 2xl:text-body 2xl:leading-5">{s}</span>
                </Checkbox>
              </div>
            ))}
          </div>
        </fieldset>
        <button type="button" onClick={() => goTo(2)} className={SUBMIT}>
          {c.next}
          <ButtonArrow />
        </button>
      </fieldset>

      {/* Step 2 */}
      <fieldset ref={step2Ref} hidden={step !== 2} disabled={step !== 2} className="flex flex-col gap-5">
        <legend className="sr-only">{c.step} 2 {c.of} 2: {c.step2}</legend>
        <Field label={c.name}>
          {(id) => <input id={id} name="name" required autoComplete="name" placeholder={c.namePh} className={FIELD} />}
        </Field>
        <Field label="E-Mail*">
          {(id) => (
            <input
              id={id}
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder={c.emailPh}
              className={FIELD}
            />
          )}
        </Field>
        <Field
          label={
            <>
              {c.message} <span className="text-white/40">(optional)</span>
            </>
          }
        >
          {(id) => (
            <textarea
              id={id}
              name="nachricht"
              rows={3}
              placeholder={c.messagePh}
              className={`${FIELD} h-[100px] resize-y`}
            />
          )}
        </Field>
        <Checkbox name="datenschutz" required>
          <span className="text-[14px] leading-6 text-white max-md:leading-5">
            {c.privacyBefore}{" "}
            <Link href={c.privacyHref} className="underline transition-colors hover:text-white/40">
              {c.privacy}
            </Link>
            {c.privacyAfter === "." ? "." : ` ${c.privacyAfter}`}
          </span>
        </Checkbox>
        <button type="submit" className={SUBMIT}>
          {c.submit}
          <ButtonArrow />
        </button>
        <button
          type="button"
          onClick={() => goTo(1)}
          className="group mx-auto flex items-center gap-[10px] text-[14px] leading-5 font-bold text-white transition-colors hover:text-white/40"
        >
          {/* hover (Figma 9403:7871): text + arrow → white/40 */}
          <RightArrow className="rotate-180 transition-opacity group-hover:opacity-40" />
          {c.back}
        </button>
        <p aria-live="polite" className={`text-center text-[14px] leading-6 text-white/80 ${sent ? "" : "sr-only"}`}>
          {sent ? c.sent : ""}
        </p>
      </fieldset>
    </form>
  );
}
