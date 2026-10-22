import type { Metadata } from "next";
import Image from "next/image";
import PageShell from "@/components/PageShell";
import { articleBySlug } from "@/lib/blog";

/*
 * TEST PAGE (not linked, noindex): proposed Magnific (ex Freepik) stock photos for the homepage Spezialgebiete slides and the 14 articles — current photo next to
 * the proposal, with the download links. The previews are Magnific's own thumbnails (hotlinked, test only). Delete when done.
 */
export const metadata: Metadata = { title: "Test – Fotos", robots: { index: false, follow: false } };

type Pick = { href: string; src: string };
const PICKS: { slug: string; cover: Pick; inline: Pick }[] = [
  { slug: "handwerker-haushaltshilfe-steuern-sparen", cover: { href: "https://www.magnific.com/free-photo/painting-apartment-wall-with-white-paint-using-roller-brush-handyman-renovating-apartment-redecoration-home-construction-while-renovating-improving-repair-decorating_18062985.htm", src: "https://img.magnific.com/free-photo/painting-apartment-wall-with-white-paint-using-roller-brush-handyman-renovating-apartment-redecoration-home-construction-while-renovating-improving-repair-decorating_482257-14184.jpg?semt=ais_hybrid&w=740&q=80" }, inline: { href: "https://www.magnific.com/free-photo/service-man-adjusting-house-heating-system_13377134.htm", src: "https://img.magnific.com/free-photo/service-man-adjusting-house-heating-system_1303-26529.jpg?semt=ais_hybrid&w=740&q=80" } },
  { slug: "e-rechnung-pflicht-was-unternehmen-jetzt-tun-sollten", cover: { href: "https://www.magnific.com/free-photo/business-woman-hands-using-laptop-computer-placed-messy-office-desktop_12985968.htm", src: "https://img.magnific.com/free-photo/business-woman-hands-using-laptop-computer-placed-messy-office-desktop_1150-37743.jpg?semt=ais_hybrid&w=740&q=80" }, inline: { href: "https://www.magnific.com/free-photo/mid-adult-businessman-entering-data-from-business-reports-computer-office_25591186.htm", src: "https://img.magnific.com/free-photo/mid-adult-businessman-entering-data-from-business-reports-computer-office_637285-758.jpg?semt=ais_hybrid&w=740&q=80" } },
  { slug: "holding-gmbh-wann-lohnt-sie-sich", cover: { href: "https://www.magnific.com/free-photo/business-meeting-office_38259696.htm", src: "https://img.magnific.com/free-photo/business-meeting-office_1268-21556.jpg?semt=ais_hybrid&w=740&q=80" }, inline: { href: "https://www.magnific.com/free-photo/happy-manager-handshaking-with-candidate-after-successful-job-interview-office_26346634.htm", src: "https://img.magnific.com/free-photo/happy-manager-handshaking-with-candidate-after-successful-job-interview-office_637285-6543.jpg?semt=ais_hybrid&w=740&q=80" } },
  { slug: "steuererklaerung-diese-unterlagen-brauchen-wir", cover: { href: "https://www.magnific.com/free-photo/young-professionals-collaborating-project-with-laptop-papers_395593003.htm", src: "https://img.magnific.com/free-photo/young-professionals-collaborating-project-with-laptop-papers_24972-2888.jpg?semt=ais_hybrid&w=740&q=80" }, inline: { href: "https://www.magnific.com/free-photo/close-up-view-female-hands-doing-calculations-documents-with-glasses-office-desk-working-process-office-concept_9945826.htm", src: "https://img.magnific.com/free-photo/close-up-view-female-hands-doing-calculations-documents-with-glasses-office-desk-working-process-office-concept_141793-21242.jpg?semt=ais_hybrid&w=740&q=80" } },
  { slug: "unternehmensnachfolge-frueh-planen", cover: { href: "https://www.magnific.com/free-photo/workers-having-little-chat-while-having-cup-coffee_13250989.htm", src: "https://img.magnific.com/free-photo/workers-having-little-chat-while-having-cup-coffee_329181-15689.jpg?semt=ais_hybrid&w=740&q=80" }, inline: { href: "https://www.magnific.com/free-photo/two-business-partners-shaking-hands-after-meeting_999574.htm", src: "https://img.magnific.com/free-photo/two-business-partners-shaking-hands-after-meeting_1262-2059.jpg?semt=ais_hybrid&w=740&q=80" } },
  { slug: "datev-unternehmen-online-belege-digital", cover: { href: "https://www.magnific.com/free-photo/front-view-woman-reading-menu-restaurant_42082212.htm", src: "https://img.magnific.com/free-photo/front-view-woman-reading-menu-restaurant_23-2150384783.jpg?semt=ais_hybrid&w=740&q=80" }, inline: { href: "https://www.magnific.com/free-photo/waist-up-shot-handsome-carpenter-planning-work-project-looking-laptop-with-pencil-hand_5699077.htm", src: "https://img.magnific.com/free-photo/waist-up-shot-handsome-carpenter-planning-work-project-looking-laptop-with-pencil-hand_1098-19097.jpg?semt=ais_hybrid&w=740&q=80" } },
  { slug: "sachbezuege-mitarbeiter-steuerfrei-belohnen", cover: { href: "https://www.magnific.com/free-photo/happy-colleagues-office-talking-with-each-other_7336247.htm", src: "https://img.magnific.com/free-photo/happy-colleagues-office-talking-with-each-other_171337-6846.jpg?semt=ais_hybrid&w=740&q=80" }, inline: { href: "https://www.magnific.com/free-photo/luxury-bearded-male-sunglasses-bicycle-downtown_26099446.htm", src: "https://img.magnific.com/free-photo/luxury-bearded-male-sunglasses-bicycle-downtown_613910-9886.jpg?semt=ais_hybrid&w=740&q=80" } },
  { slug: "grundsteuer-bescheid-pruefen", cover: { href: "https://www.magnific.com/free-photo/asphalt-road-town-sunset-rural-landscape_25354427.htm", src: "https://img.magnific.com/free-photo/asphalt-road-town-sunset-rural-landscape_169016-19774.jpg?semt=ais_hybrid&w=740&q=80" }, inline: { href: "https://www.magnific.com/free-photo/hand-filling-document-closeup_5216393.htm", src: "https://img.magnific.com/free-photo/hand-filling-document-closeup_1150-14905.jpg?semt=ais_hybrid&w=740&q=80" } },
  { slug: "freiberufler-gmbh-oder-einzelpraxis", cover: { href: "https://www.magnific.com/free-photo/asian-man-drawing-blueprint-his-cozy-office_5698554.htm", src: "https://img.magnific.com/free-photo/asian-man-drawing-blueprint-his-cozy-office_1098-18817.jpg?semt=ais_hybrid&w=740&q=80" }, inline: { href: "https://www.magnific.com/free-photo/male-physician-giving-prescription-paper-sick-person-checkup-visit-appointment-office-examination-report-with-health-care-information-disease-diagnosis-treatment-cure-illness_29337031.htm", src: "https://img.magnific.com/free-photo/male-physician-giving-prescription-paper-sick-person-checkup-visit-appointment-office-examination-report-with-health-care-information-disease-diagnosis-treatment-cure-illness_482257-46466.jpg?semt=ais_hybrid&w=740&q=80" } },
  { slug: "gobd-ordnung-digitale-buchhaltung", cover: { href: "https://www.magnific.com/free-photo/private-investigator-searching-files-based-case-names-archive_177183208.htm", src: "https://img.magnific.com/free-photo/private-investigator-searching-files-based-case-names-archive_482257-83351.jpg?semt=ais_hybrid&w=740&q=80" }, inline: { href: "https://www.magnific.com/free-photo/woman-using-printer-office_28478598.htm", src: "https://img.magnific.com/free-photo/woman-using-printer-office_23-2149457036.jpg?semt=ais_hybrid&w=740&q=80" } },
  { slug: "erbschaft-schenkung-freibetraege-nutzen", cover: { href: "https://www.magnific.com/free-photo/cute-small-girl-spending-time-with-her-grandparents-home_26634277.htm", src: "https://img.magnific.com/free-photo/cute-small-girl-spending-time-with-her-grandparents-home_637285-9709.jpg?semt=ais_hybrid&w=740&q=80" }, inline: { href: "https://www.magnific.com/free-photo/man-with-pen-signs-document_8316974.htm", src: "https://img.magnific.com/free-photo/man-with-pen-signs-document_8353-11441.jpg?semt=ais_hybrid&w=740&q=80" } },
  { slug: "jahresabschluss-fristen-unterlagen", cover: { href: "https://www.magnific.com/free-photo/network-corporate-gadget-touchpad-hand-contemporary_1235235.htm", src: "https://img.magnific.com/free-photo/network-corporate-gadget-touchpad-hand-contemporary_1421-251.jpg?semt=ais_hybrid&w=740&q=80" }, inline: { href: "https://www.magnific.com/free-photo/man-scanning-barcode-from-cargo-woman-with-tablet_20879366.htm", src: "https://img.magnific.com/free-photo/man-scanning-barcode-from-cargo-woman-with-tablet_259150-56906.jpg?semt=ais_hybrid&w=740&q=80" } },
  { slug: "firmenwagen-ein-prozent-oder-fahrtenbuch", cover: { href: "https://www.magnific.com/free-photo/handsome-man-posing-near-luxury-car-showroom_27526768.htm", src: "https://img.magnific.com/free-photo/handsome-man-posing-near-luxury-car-showroom_7502-9569.jpg?semt=ais_hybrid&w=740&q=80" }, inline: { href: "https://www.magnific.com/free-photo/woman-charging-electro-car-by-her-house_6190051.htm", src: "https://img.magnific.com/free-photo/woman-charging-electro-car-by-her-house_1303-17810.jpg?semt=ais_hybrid&w=740&q=80" } },
  { slug: "investitionsabzugsbetrag-steuern-sparen", cover: { href: "https://www.magnific.com/free-photo/senior-quality-control-inspector-young-worker-cooperating-while-analyzing-manufactured-products-factory-plant_25856099.htm", src: "https://img.magnific.com/free-photo/senior-quality-control-inspector-young-worker-cooperating-while-analyzing-manufactured-products-factory-plant_637285-4152.jpg?semt=ais_hybrid&w=740&q=80" }, inline: { href: "https://www.magnific.com/free-photo/general-manager-using-her-card-purchase-clothes-treat-herself_416763374.htm", src: "https://img.magnific.com/free-photo/general-manager-using-her-card-purchase-clothes-treat-herself_482257-119848.jpg?semt=ais_hybrid&w=740&q=80" } }
];

/** homepage slider "Spezialgebiete & Gestaltungsberatung" (Specializations.tsx), slides 1–7 */
const SPEZ: { title: string; current: string; pick: Pick }[] = [
  { title: "Einbringung eines Einzelunternehmens in eine GmbH", current: "/images/specializations/slide-1.jpg", pick: { href: "https://www.magnific.com/free-photo/sharing-ideas-with-coworker_5400523.htm", src: "https://img.magnific.com/free-photo/sharing-ideas-with-coworker_1098-14504.jpg?semt=ais_hybrid&w=740&q=80" } },
  { title: "1-stöckiges GmbH-Holding-Modell", current: "/images/specializations/slide-2.jpg", pick: { href: "https://www.magnific.com/free-photo/business-people-discussing-new-design-project-executive-team-meeting_3953825.htm", src: "https://img.magnific.com/free-photo/business-people-discussing-new-design-project-executive-team-meeting_1163-4788.jpg?semt=ais_hybrid&w=740&q=80" } },
  { title: "Umstrukturierung einer GmbH in ein 1-stöckiges Holding-Modell (Anteilstausch)", current: "/images/specializations/slide-3.jpg", pick: { href: "https://www.magnific.com/free-photo/executives-finishing-up-meeting_857885.htm", src: "https://img.magnific.com/free-photo/executives-finishing-up-meeting_1098-1179.jpg?semt=ais_hybrid&w=740&q=80" } },
  { title: "Steueroptimierte Mitarbeiter-Benefits und Zusatzleistungen (insb. für GmbH-Geschäftsführer)", current: "/images/specializations/slide-4.jpg", pick: { href: "https://www.magnific.com/free-photo/confident-successful-young-man-working-cafe_999232.htm", src: "https://img.magnific.com/free-photo/confident-successful-young-man-working-cafe_1262-1774.jpg?semt=ais_hybrid&w=740&q=80" } },
  { title: "Prozessoptimierung in der Finanz- und Lohnbuchhaltung", current: "/images/specializations/slide-5.jpg", pick: { href: "https://www.magnific.com/free-photo/two-business-partners-paperwork_9616342.htm", src: "https://img.magnific.com/free-photo/two-business-partners-paperwork_273609-4662.jpg?semt=ais_hybrid&w=740&q=80" } },
  { title: "Nachfolgeregelung im Zusammenhang mit Familien-KG", current: "/images/specializations/slide-6.jpg", pick: { href: "https://www.magnific.com/free-photo/positive-female-agent-showing-project-presentation-laptop-young-woman-mature-man-pointing-pen-display-explaining-details_11076324.htm", src: "https://img.magnific.com/free-photo/positive-female-agent-showing-project-presentation-laptop-young-woman-mature-man-pointing-pen-display-explaining-details_74855-10334.jpg?semt=ais_hybrid&w=740&q=80" } },
  { title: "Steuerliche Gestaltung von Erwerbs- und Sanierungsmaßnahmen von Immobilien", current: "/images/specializations/slide-7.jpg", pick: { href: "https://www.magnific.com/free-photo/young-couple-examining-blueprints-with-real-estate-agent-while-buying-new-home_26345104.htm", src: "https://img.magnific.com/free-photo/young-couple-examining-blueprints-with-real-estate-agent-while-buying-new-home_637285-6111.jpg?semt=ais_hybrid&w=740&q=80" } }
];

function Pair({ label, current, pick, index }: { label: string; current: string; pick: Pick; index: string }) {
  return (
    <div className="flex flex-col gap-[10px]">
      <p className="text-label font-bold text-blue uppercase">{label}</p>
      <div className="grid grid-cols-2 gap-[10px]">
        <figure className="flex flex-col gap-2">
          <span className="relative block aspect-[4/3] overflow-hidden bg-dark/5">
            <Image src={current} alt="" fill sizes="300px" className="object-cover" />
          </span>
          <figcaption className="text-[13px] leading-[18px] text-dark/60">Зараз: {current.split("/").pop()}</figcaption>
        </figure>
        <figure className="flex flex-col gap-2">
          <a href={pick.href} target="_blank" rel="noopener noreferrer" className="group relative block aspect-[4/3] overflow-hidden border-2 border-blue">
            {/* eslint-disable-next-line @next/next/no-img-element -- remote stock thumbnail, test page only */}
            <img src={pick.src} alt="" className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <span className="absolute top-2 left-2 bg-blue px-2 py-1 text-[12px] font-bold text-white">{index}</span>
          </a>
          <figcaption className="text-[13px] leading-[18px]">
            <a href={pick.href} target="_blank" rel="noopener noreferrer" className="font-bold text-blue underline underline-offset-2 hover:text-red-dark">
              Пропозиція — відкрити на Magnific ↗
            </a>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}

export default function FotosTestPage() {
  return (
    <PageShell>
      <div className="container-site flex flex-col gap-[10px] pt-[110px] pb-(--hg) md:pt-[140px] lg:pt-[190px] 2xl:pt-[210px]">
        <h1 className="font-display text-h2 font-bold uppercase">
          Тест: <span className="text-blue">фото для статей</span>
        </h1>
        <p className="max-w-[760px] text-lead text-dark/80 max-xl:text-[16px] max-xl:leading-[24px]">
          Для кожної статті: зліва поточне фото, справа пропозиція з Magnific (клік відкриває сторінку для завантаження). Усі пропозиції —
          безкоштовні, не AI, горизонтальні. Безкоштовна ліцензія вимагає підпис «Designed by Magnific».
        </p>
      </div>
      <div className="container-site flex flex-col gap-(--hg) pb-(--hg)">
        <h2 className="font-display text-h3 font-bold uppercase">Головна: Spezialgebiete &amp; Gestaltungsberatung</h2>
        <div className="grid gap-x-[30px] gap-y-(--hg) lg:grid-cols-2">
          {SPEZ.map((x, i) => (
            <section key={x.title} aria-label={x.title} className="flex flex-col gap-5">
              <h3 className="text-[18px] leading-[24px] font-extrabold tracking-[-0.05em]">
                S{i + 1} — {x.title}
              </h3>
              <Pair label="Слайд" current={x.current} pick={x.pick} index={`S${i + 1}`} />
            </section>
          ))}
        </div>
      </div>
      <div className="container-site flex flex-col gap-(--hg) pb-[calc(var(--vs)*120px)]">
        <h2 className="font-display text-h3 font-bold uppercase">Статті блогу</h2>
        {PICKS.map((p, i) => {
          const a = articleBySlug(p.slug)!;
          const inline = a.body.find((b) => b.type === "media");
          const n = String(i + 1).padStart(2, "0");
          return (
            <section key={p.slug} aria-labelledby={`f${n}`} className="flex flex-col gap-5 border-t border-dark/10 pt-(--hg)">
              <h2 id={`f${n}`} className="text-[18px] leading-[24px] font-extrabold tracking-[-0.05em] 2xl:text-[20px] 2xl:leading-[26px]">
                {n} — {a.title}
              </h2>
              <div className="grid gap-[30px] lg:grid-cols-2">
                <Pair label="Обкладинка" current={a.image.src} pick={p.cover} index={`${n}a`} />
                <Pair label="Фото в тексті (блок зі списком)" current={inline && inline.type === "media" ? inline.image.src : ""} pick={p.inline} index={`${n}b`} />
              </div>
            </section>
          );
        })}
      </div>
    </PageShell>
  );
}
