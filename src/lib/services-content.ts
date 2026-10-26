import type { ReactNode } from "react";

/**
 * Content of the seven service pages (/leistungen/<slug>/), in the order of the Leistungen block.
 * Sources: the service texts of the current site ahlhoff.de (Steuerberatung für Unternehmen / Privatpersonen,
 * Unternehmensberatung, DATEV Unternehmen online, Digitale Beratung) and the Spezialgebiete of the homepage.
 */
export type ServiceContent = {
  slug: string;
  title: string;
  /** short claim, as on the homepage card */
  claim: string;
  /** meta description */
  description: string;
  /** H2 of the overview section: [lead, blue accent] — one per service */
  overviewTitle: [string, string];
  icon: string;
  image: { src: string; alt: string };
  intro: string[];
  /** "Das sind Ihre Vorteile" — cards */
  benefits: { title: string; text: string }[];
  /** scope of services — titled lists */
  scope: { title: string; items: string[] }[];
};

/** for now the same photo on every service page (client) */
const SERVICE_PHOTO = { src: "/images/services/betriebswirtschaft.jpg", alt: "Beraterin prüft Unterlagen mit Taschenrechner und Laptop" };

export const SERVICE_PAGES: ServiceContent[] = [
  {
    slug: "erstellung-jahresabschluesse-finanzbuchfuehrungen",
    title: "Erstellung von Jahresabschlüssen und Finanzbuchführungen",
    claim: "Steueroptimiert unter Verwendung digitaler Schnittstellen.",
    description:
      "Jahresabschluss und Finanzbuchführung — steueroptimiert, fristgerecht und digital über DATEV-Schnittstellen. Auf Wunsch inklusive Lohnbuchhaltung.",
    overviewTitle: ["Zahlen, auf die Sie", "bauen können"],
    icon: "/images/services/icon-jahresabschluss.svg",
    image: SERVICE_PHOTO,
    intro: [
      "Ein Jahresabschluss ist mehr als eine Pflicht: Er ist die Grundlage für Ihre Steuererklärungen, für Gespräche mit Banken und für Ihre nächsten Entscheidungen. Wir erstellen ihn steueroptimiert — Ansatz- und Bewertungswahlrechte nutzen wir gezielt zu Ihren Gunsten.",
      "Die laufende Finanzbuchführung läuft digital über DATEV: Bankkonten, Kasse und Rechnungsprogramm sind per Schnittstelle angebunden, Ihre Zahlen stehen zeitnah zur Verfügung. Auf Wunsch übernehmen wir auch die Lohnbuchhaltung.",
    ],
    benefits: [
      {
        title: "Steueroptimiert erstellt",
        text: "Ansatz- und Bewertungswahlrechte nutzen wir gezielt — abgestimmt auf Ihre steuerliche Gesamtsituation.",
      },
      {
        title: "Digital angebunden",
        text: "Bank, Kasse und Rechnungsprogramm laufen per Schnittstelle in die Buchhaltung — weniger Papier, schnellere Zahlen.",
      },
      {
        title: "Abschlussbesprechung",
        text: "Nach Fertigstellung erläutern wir jeden Posten Ihres Jahresabschlusses und die wesentlichen Veränderungen zum Vorjahr.",
      },
    ],
    scope: [
      {
        title: "Jahresabschluss",
        items: [
          "Erstellung auf Basis der vorgelegten oder von uns erstellten Buchführung",
          "Abschlussbesprechung mit Plausibilitätsprüfung",
          "Übermittlung der E-Bilanz an das Finanzamt",
          "Offenlegung im Unternehmensregister",
        ],
      },
      {
        title: "Laufende Finanzbuchführung",
        items: [
          "Monatliche Buchführung digital über DATEV",
          "Anbindung von Bank, Kasse und Rechnungsprogramm per Schnittstelle",
          "Betriebswirtschaftliche Auswertung und Summen- und Saldenliste",
          "Controlling-Report und Branchenvergleich",
        ],
      },
      {
        title: "Lohnbuchhaltung (auf Wunsch)",
        items: [
          "Monatliche Abrechnungen und Lohnjournal",
          "Meldungen an Finanzämter und Krankenkassen",
          "Versand der Abrechnungen an Ihre Mitarbeiter",
          "Begleitung bei Lohnsteuer- und Sozialversicherungsprüfungen",
        ],
      },
    ],
  },
  {
    slug: "planung-holdingmodelle",
    title: "Planung von Holdingmodellen",
    claim: "Steueroptimale Unternehmensstrukturen aufbauen und langfristig absichern.",
    description:
      "Holding-GmbH, Anteilstausch und Rechtsformwahl: Wir entwickeln Unternehmensstrukturen, die Gewinne steuerlich optimal vereinnahmen und Ihr Vermögen absichern.",
    overviewTitle: ["Die richtige Struktur", "für Ihr Vermögen"],
    icon: "/images/services/icon-holding.svg",
    image: SERVICE_PHOTO,
    intro: [
      "Die richtige Struktur entscheidet darüber, wie viel vom Unternehmensgewinn am Ende bei Ihnen ankommt. Eine Holding-GmbH ermöglicht die steuerbegünstigte Vereinnahmung von Ausschüttungen und Veräußerungsgewinnen und schützt das operative Vermögen.",
      "Auf Basis Ihrer Zahlen und Ziele vergleichen wir die Steuerbelastung der möglichen Rechtsformen und setzen die passende Struktur gemeinsam mit Ihnen um — von der Konzeption bis zur Abstimmung mit dem Finanzamt.",
    ],
    benefits: [
      {
        title: "Beteiligungsprivileg nutzen",
        text: "Gewinne aus Tochtergesellschaften fließen der Holding nach § 8b KStG weitgehend steuerfrei zu und stehen für Reinvestitionen bereit.",
      },
      {
        title: "Vermögen absichern",
        text: "Die Trennung von operativem Geschäft und Vermögen schützt Rücklagen und schafft Spielraum für Nachfolge oder Verkauf.",
      },
      {
        title: "Steuerneutral umstrukturieren",
        text: "Bestehende GmbHs überführen wir im Wege des qualifizierten Anteilstauschs (§ 21 UmwStG) in eine Holdingstruktur.",
      },
    ],
    scope: [
      {
        title: "Holding-Gestaltung",
        items: [
          "Konzeption und Errichtung der Holding-GmbH",
          "Gestaltung von Gewinnabführungs- und Beherrschungsverträgen",
          "Nachträgliche Holding per Anteilstausch",
          "Vorbereitung auf Nachfolge- oder Exit-Szenarien",
        ],
      },
      {
        title: "Rechtsform & Umwandlung",
        items: [
          "Steuerbelastungsvergleich nach Rechtsformen",
          "Einbringung eines Einzelunternehmens in eine GmbH (§ 20 UmwStG)",
          "Umwandlungen, Verschmelzungen und Abspaltungen",
          "Gestaltung von Gesellschaftsverträgen unter steuerlichen Gesichtspunkten",
        ],
      },
    ],
  },
  {
    slug: "steuergestaltung-kapitalgesellschaften",
    title: "Steuergestaltung für Kapitalgesellschaften",
    claim: "Laufende Optimierung und strategische Beratung für Kapitalgesellschaften.",
    description:
      "Betriebliche Steuererklärungen, Steuersparmodelle und Betriebsprüfungen: laufende steuerliche Optimierung für GmbH und Gesellschafter-Geschäftsführer.",
    overviewTitle: ["Steuerlast senken —", "mit System"],
    icon: "/images/services/icon-steuergestaltung.svg",
    image: SERVICE_PHOTO,
    intro: [
      "Wir möchten zukunftsorientiert für Sie tätig werden: Auf Basis der Vergangenheitsdaten und vor dem Hintergrund der wirtschaftlichen Entwicklung entwickeln wir ein steuerliches Konzept, das auf Ihre GmbH zugeschnitten ist und die Steuerbelastung von Gesellschaft und Gesellschaftern dauerhaft senkt.",
      "Dazu gehören die laufenden betrieblichen Steuererklärungen ebenso wie die Gestaltung von Geschäftsführervergütung, Mitarbeiter-Benefits und die Begleitung bei Betriebsprüfungen.",
    ],
    benefits: [
      {
        title: "Vergütung angemessen gestalten",
        text: "Gehalt, Tantieme und Pensionszusagen für Gesellschafter-Geschäftsführer gestalten wir so, dass sie steuerlich anerkannt werden — ohne verdeckte Gewinnausschüttung.",
      },
      {
        title: "Aktuelle Rechtslage genutzt",
        text: "Neue Gesetze und Urteile prüfen wir laufend darauf, ob sie für Ihre GmbH Chancen oder Risiken bergen.",
      },
      {
        title: "Sicher durch Prüfungen",
        text: "Bei Betriebsprüfungen und vor den Finanzgerichten vertreten wir Ihre Interessen — kompetent und mit Erfahrung.",
      },
    ],
    scope: [
      {
        title: "Laufende Beratung",
        items: [
          "Erstellung der betrieblichen Steuererklärungen",
          "Konzeption von Steuersparmodellen",
          "Steueroptimierte Mitarbeiter-Benefits (§ 37b EStG, Sachbezüge)",
          "Internationales Steuerrecht",
        ],
      },
      {
        title: "Prüfung & Verfahren",
        items: [
          "Mitwirkung bei Betriebsprüfungen",
          "Prüfung von Steuerbescheiden und Einsprüche",
          "Prozessführung vor Finanzgerichten",
          "Abstimmung mit dem Finanzamt",
        ],
      },
    ],
  },
  {
    slug: "unternehmensnachfolge",
    title: "Unternehmensnachfolge",
    claim: "Schenkungs- und Erbschaftsteuer gezielt minimieren.",
    description:
      "Unternehmensnachfolge mit Plan: Bewertung, Übertragung und erbschaft- und schenkungsteuerliche Gestaltung — damit Ihr Lebenswerk in guten Händen bleibt.",
    overviewTitle: ["Ihr Lebenswerk", "in guten Händen"],
    icon: "/images/services/icon-nachfolge.svg",
    image: SERVICE_PHOTO,
    intro: [
      "Eine Unternehmensnachfolge braucht Zeit und eine Struktur, die steuerlich wie familiär trägt. Wir begleiten Sie von der ersten Bestandsaufnahme bis zur Übertragung — innerhalb der Familie oder an externe Nachfolger.",
      "Dabei verbinden wir die Unternehmensbewertung mit der erbschaft- und schenkungsteuerlichen Gestaltung und der passenden Gesellschaftsstruktur — bis hin zur Gründung eines Familienpools, über den Vermögen gebündelt und steuergünstig übertragen wird.",
    ],
    benefits: [
      {
        title: "Frühzeitig planen",
        text: "Wer rechtzeitig beginnt, kann Freibeträge mehrfach nutzen und Begünstigungen für Betriebsvermögen sichern.",
      },
      {
        title: "Fundierte Bewertung",
        text: "Aus Jahresabschluss und Buchführung leiten wir einen belastbaren Unternehmenswert ab — als Basis für Gespräche und Verträge.",
      },
      {
        title: "Familie & Steuern abgestimmt",
        text: "Gesellschaftsverträge, Nießbrauch und Pflichtteilsfragen stimmen wir gemeinsam mit Ihren Rechtsberatern ab.",
      },
    ],
    scope: [
      {
        title: "Nachfolge & Übertragung",
        items: [
          "Erbschaft- und Schenkungsteuer",
          "Übertragung von Anteilen unter Nießbrauchsvorbehalt",
          "Gestaltung von Gesellschaftsverträgen unterschiedlicher Rechtsformen",
          "Nutzung erbschaft- und schenkungsteuerlicher Begünstigungen",
        ],
      },
      {
        title: "Betriebswirtschaftliche Begleitung",
        items: [
          "Unternehmensbewertung",
          "Familienpool: Vermögen bündeln und steuergünstig übertragen",
          "Rentabilitäts- und Liquiditätsplanung",
          "Umstrukturierung vor der Übergabe",
        ],
      },
    ],
  },
  {
    slug: "steuerberatung-privatpersonen",
    title: "Steuerberatung Privatpersonen",
    claim: "Für Unternehmer, Immobilienbesitzer und Führungskräfte, die bestehende Steuergesetze optimal ausschöpfen möchten.",
    description:
      "Einkommensteuer für Unternehmer, Immobilienbesitzer und Führungskräfte: Erklärung, Bescheidprüfung und Immobilienberatung — damit Sie bestehende Steuergesetze optimal ausschöpfen.",
    overviewTitle: ["Ihre Steuern,", "optimal ausgeschöpft"],
    icon: "/images/services/icon-privat.svg",
    image: SERVICE_PHOTO,
    intro: [
      "Für Unternehmer, Immobilienbesitzer und Führungskräfte ist die Einkommensteuererklärung selten Routine: Gehalt, Ausschüttungen, Kapitalerträge und Mieteinnahmen greifen ineinander. Wir erstellen Ihre Erklärung, übernehmen die Kommunikation mit dem Finanzamt und schöpfen die bestehenden Steuergesetze für Sie aus.",
      "Bei Immobilien begleiten wir Erwerb, Sanierung und Vermietung steuerlich — von erhöhten Abschreibungen bis zur Frage, wann ein gewerblicher Grundstückshandel droht.",
    ],
    benefits: [
      {
        title: "Zeitnah und fristgerecht",
        text: "Ihre Steuererklärung wird pünktlich erstellt — vor der Abgabe besprechen wir alle Punkte und die zu erwartende Steuerbelastung.",
      },
      {
        title: "Alle Vergünstigungen",
        text: "Wir weisen Sie auf steuerliche Vorteile hin, etwa erhöhte Abschreibungen bei Immobilien oder die Günstigerprüfung bei Kapitalerträgen.",
      },
      {
        title: "Bescheid geprüft",
        text: "Wir prüfen jeden Steuerbescheid, legen bei Abweichungen Einspruch ein und stellen Anpassungsanträge bei zu hohen Vorauszahlungen.",
      },
    ],
    scope: [
      {
        title: "Steuererklärung & Bescheid",
        items: [
          "Einkommensteuererklärung inklusive aller Anlagen",
          "Kapitalvermögen und Günstigerprüfung",
          "Prüfung des Steuerbescheids, Einspruch bei Abweichungen",
          "Anpassung der Vorauszahlungen",
        ],
      },
      {
        title: "Immobilien",
        items: [
          "Erhöhte Abschreibungen (§§ 7h, 7i, 7b EStG)",
          "Anschaffungs- vs. Herstellungskosten bei Sanierungen",
          "Vermeidung eines gewerblichen Grundstückshandels",
          "Vermietung und Verpachtung, Instandhaltungsaufwendungen",
        ],
      },
    ],
  },
  {
    slug: "digitale-prozessoptimierung",
    title: "Digitale Prozessoptimierung",
    claim: "Beratung in allen Bereichen der Digitalisierung unter Anwendung moderner KI-Technologie.",
    description:
      "DATEV Unternehmen online, KI-gestützte Belegverarbeitung und digitale Beratung: Wir digitalisieren Ihre Buchhaltung — für schnellere Zahlen und weniger Papier.",
    overviewTitle: ["Weniger Papier,", "schnellere Zahlen"],
    icon: "/images/services/icon-digital.svg",
    image: SERVICE_PHOTO,
    intro: [
      "Digitalisierung ist unser Anspruch — und Ihre Chance. Mit DATEV Unternehmen online tauschen Sie Belege und Daten für Buchführung und Lohn über die DATEV-Cloud mit uns aus; wir erledigen die Buchhaltung und stellen Ihnen die Auswertungen bereit.",
      "Wo es sinnvoll ist, setzen wir KI-gestützte Werkzeuge ein — etwa für die automatische Belegerkennung und Buchungsvorschläge. Beratungen führen wir auf Wunsch per Videokonferenz, ausschließlich über Plattformen mit Ende-zu-Ende-Verschlüsselung.",
    ],
    benefits: [
      {
        title: "Ein System für alles",
        text: "Der komplette kaufmännische Prozess und die Lohnabrechnung laufen über DATEV — ohne Medienbrüche.",
      },
      {
        title: "Belege bleiben bei Ihnen",
        text: "Originale bleiben im Unternehmen, ein revisionssicheres digitales Belegarchiv steht jederzeit zur Verfügung.",
      },
      {
        title: "Ortsunabhängig beraten",
        text: "Beratung per Videokonferenz spart Fahrtzeiten — Unterlagen und Bildschirme teilen wir direkt im Gespräch.",
      },
    ],
    scope: [
      {
        title: "Digitale Buchhaltung",
        items: [
          "DATEV Unternehmen online",
          "Digitale Belegübermittlung an die Kanzlei",
          "Einführung digitaler Belegerfassung und Schnittstellen",
          "KI-gestützte Belegerkennung und Buchungsvorschläge",
        ],
      },
      {
        title: "Digitale Zusammenarbeit",
        items: [
          "Beratung per Videokonferenz mit Ende-zu-Ende-Verschlüsselung",
          "Digitale Lohnprozesse und Mitarbeiter-Self-Service",
          "Individuelle Prozessanalyse und Umsetzungsbegleitung",
          "Schneller Zugriff auf betriebs- und personalwirtschaftliche Auswertungen",
        ],
      },
    ],
  },
  {
    slug: "betriebswirtschaftliche-beratung",
    title: "Betriebswirtschaftliche Beratung",
    claim: "Analyse und Optimierung der Kostenstruktur, Kosten- und Leistungsrechnung, Rentabilitäts-, Kosten- und Finanzplanung.",
    description:
      "Analyse der Kostenstruktur, Kosten- und Leistungsrechnung sowie Rentabilitäts-, Kosten- und Finanzplanung — für fundierte unternehmerische Entscheidungen auf Basis Ihrer Zahlen.",
    overviewTitle: ["Entscheidungen", "auf Basis von Zahlen"],
    icon: "/images/services/icon-betriebswirtschaft.svg",
    image: SERVICE_PHOTO,
    intro: [
      "Steuerberatung endet für uns nicht bei der Steuererklärung. Aus Ihrer Buchführung und Ihrem Jahresabschluss wissen wir, wie Ihr Unternehmen wirtschaftlich dasteht — diese Zahlen nutzen wir, um Sie bei Ihren Entscheidungen zu unterstützen.",
      "Wir analysieren Ihre Kostenstruktur, bauen eine Kosten- und Leistungsrechnung auf und erstellen Rentabilitäts-, Kosten- und Finanzpläne — als Grundlage für Investitionen, Gespräche mit Banken und die strategische Planung.",
    ],
    benefits: [
      {
        title: "Kosten im Griff",
        text: "Wir zeigen, wo Ihre Kosten entstehen, welche Bereiche sich rechnen und wo sich Einsparpotenziale ergeben.",
      },
      {
        title: "Planbare Zukunft",
        text: "Rentabilitäts-, Kosten- und Finanzplanung machen sichtbar, wie sich Ihre Entscheidungen auf Ergebnis und Liquidität auswirken.",
      },
      {
        title: "Steuern mitgedacht",
        text: "Betriebswirtschaftliche und steuerliche Sicht kommen aus einer Hand — Ihre Planung berücksichtigt die steuerlichen Folgen von Anfang an.",
      },
    ],
    scope: [
      {
        title: "Analyse & Kostenrechnung",
        items: [
          "Analyse und Optimierung der Kostenstruktur",
          "Erstellung einer Kosten- und Leistungsrechnung",
          "Auswertung der betriebswirtschaftlichen Kennzahlen",
          "Vergleich mit Vorjahren und Planwerten",
        ],
      },
      {
        title: "Planung",
        items: [
          "Rentabilitätsplanung",
          "Kostenplanung",
          "Finanz- und Liquiditätsplanung",
          "Unterlagen für Banken und Investitionsentscheidungen",
        ],
      },
    ],
  },
];

export const serviceBySlug = (slug: string) => SERVICE_PAGES.find((s) => s.slug === slug);

/** Questions per service page (FAQ block). Written for the new site — to be reviewed by the firm. */
export const SERVICE_FAQ: Record<string, { question: string; answer: string }[]> = {
  "erstellung-jahresabschluesse-finanzbuchfuehrungen": [
    {
      question: "Wie kommen meine Belege zu Ihnen?",
      answer:
        "Am einfachsten digital über DATEV Unternehmen online — per Upload, Scanner oder automatisch aus dem Bankkonto. Wer lieber mit Papier arbeitet, kann uns die Unterlagen weiterhin bringen oder schicken.",
    },
    {
      question: "Bis wann muss der Jahresabschluss fertig sein?",
      answer:
        "Das hängt von Rechtsform und Größe ab. Wir planen die Fristen für Sie, erinnern rechtzeitig an fehlende Unterlagen und besprechen den fertigen Abschluss persönlich mit Ihnen.",
    },
    {
      question: "Übernehmen Sie auch die Lohnabrechnung?",
      answer:
        "Ja — von der monatlichen Abrechnung über Meldungen an Sozialversicherung und Finanzamt bis zur Beratung zu steuerfreien Zusatzleistungen für Ihr Team.",
    },
  ],
  "planung-holdingmodelle": [
    {
      question: "Ab wann lohnt sich eine Holding?",
      answer:
        "Typischerweise, wenn Ihre GmbH nachhaltig Gewinne erzielt, die Sie nicht privat benötigen, oder wenn Beteiligungen, Investitionen oder ein späterer Verkauf geplant sind. Wir rechnen das für Ihren Fall konkret durch.",
    },
    {
      question: "Kann ich eine bestehende GmbH nachträglich in eine Holding einbringen?",
      answer:
        "Ja, meist steuerneutral über eine Einbringung oder einen Anteilstausch. Sperrfristen und Bewertungsfragen müssen dabei sorgfältig beachtet werden.",
    },
    {
      question: "Welche laufenden Kosten entstehen?",
      answer:
        "Eine zusätzliche Gesellschaft bedeutet eigene Buchführung, Jahresabschluss und Steuererklärungen. Diese Kosten stellen wir dem Steuervorteil gegenüber, bevor Sie entscheiden.",
    },
  ],
  "steuergestaltung-kapitalgesellschaften": [
    {
      question: "Wie hoch sollte mein Geschäftsführergehalt sein?",
      answer:
        "Es muss angemessen sein, sonst droht eine verdeckte Gewinnausschüttung. Wir finden die Balance zwischen Gehalt, Tantieme, Pensionszusagen und Ausschüttung, die insgesamt am wenigsten Steuern kostet.",
    },
    {
      question: "Begleiten Sie uns bei einer Betriebsprüfung?",
      answer: "Ja. Wir bereiten die Prüfung mit Ihnen vor, sind bei Gesprächen mit dem Prüfer dabei und vertreten Sie in Einspruchsverfahren.",
    },
    {
      question: "Wie oft sprechen wir über Gestaltungsmöglichkeiten?",
      answer:
        "Mindestens einmal im Jahr im Rahmen der Abschlussbesprechung — und immer dann, wenn sich bei Ihnen oder im Steuerrecht etwas Wesentliches ändert.",
    },
  ],
  unternehmensnachfolge: [
    {
      question: "Wann sollte ich mit der Nachfolgeplanung beginnen?",
      answer:
        "Idealerweise fünf bis zehn Jahre vor der geplanten Übergabe. Freibeträge stehen alle zehn Jahre neu zur Verfügung, und viele Verschonungsregeln setzen Fristen voraus.",
    },
    {
      question: "Wie wird der Wert meines Unternehmens ermittelt?",
      answer:
        "Wir erstellen eine fundierte Unternehmensbewertung nach anerkannten Verfahren — als Grundlage für Verhandlungen, für die Erbschaft- und Schenkungsteuer und für eine faire Lösung in der Familie.",
    },
    {
      question: "Arbeiten Sie mit Notaren und Rechtsanwälten zusammen?",
      answer:
        "Ja. Gesellschaftsvertrag, Testament und steuerliche Gestaltung stimmen wir eng mit Ihren Rechtsberatern ab — oder empfehlen Ihnen erfahrene Partner.",
    },
  ],
  "steuerberatung-privatpersonen": [
    {
      question: "Lohnt sich ein Steuerberater auch für meine Einkommensteuererklärung?",
      answer:
        "Gerade bei mehreren Einkunftsarten — etwa Gehalt, Beteiligungen und Vermietung — finden wir regelmäßig Abzüge und Gestaltungen, die die Kosten der Beratung deutlich übersteigen.",
    },
    {
      question: "Prüfen Sie auch meinen Steuerbescheid?",
      answer: "Ja. Jeder Bescheid wird mit der Erklärung abgeglichen; bei Abweichungen legen wir für Sie Einspruch ein.",
    },
    {
      question: "Welche Unterlagen brauchen Sie von mir?",
      answer:
        "Je nach Situation Lohnsteuerbescheinigungen, Belege zu Werbungskosten und Sonderausgaben, Mietunterlagen und Kapitalerträge. Sie erhalten von uns eine persönliche Checkliste.",
    },
  ],
  "digitale-prozessoptimierung": [
    {
      question: "Brauche ich spezielle Software?",
      answer:
        "Nein. DATEV Unternehmen online läuft im Browser. Wir richten den Zugang ein und binden Ihre Bankkonten und — wenn gewünscht — Ihr Rechnungsprogramm an.",
    },
    {
      question: "Wie sicher sind meine Daten?",
      answer: "Die Daten liegen in deutschen Rechenzentren der DATEV eG, verschlüsselt und revisionssicher archiviert.",
    },
    {
      question: "Wie lange dauert die Umstellung?",
      answer: "In der Regel wenige Wochen. Wir schulen Ihr Team und passen die Abläufe Schritt für Schritt an Ihren Betrieb an.",
    },
  ],
  "betriebswirtschaftliche-beratung": [
    {
      question: "Für wen eignet sich eine betriebswirtschaftliche Beratung?",
      answer:
        "Für Unternehmen jeder Größe, die ihre Kosten kennen und ihre Entwicklung planen möchten — besonders vor Investitionen, bei Wachstum oder wenn die Ergebnisse hinter den Erwartungen bleiben.",
    },
    {
      question: "Welche Unterlagen brauchen Sie dafür?",
      answer:
        "In der Regel genügen Buchführung und Jahresabschluss. Betreuen wir Ihre Buchhaltung bereits, liegen uns die Zahlen vor, und wir können direkt beginnen.",
    },
    {
      question: "Unterstützen Sie auch bei Bankgesprächen?",
      answer: "Ja. Rentabilitäts- und Finanzpläne bereiten wir so auf, dass sie als Grundlage für Finanzierungsgespräche dienen.",
    },
  ],
};

/**
 * Version 2 of the service pages (competitor review, test copy /test/leistung-neu/ first): occasions, concrete scope,
 * facts table (deadlines etc.), contact quote, the service's own process, longer FAQ (incl. fees), related articles.
 */
export type ServiceExtras = {
  occasions: { title: string; text: string }[];
  scope: { title: string; items: string[] }[];
  facts: { eyebrow: string; title: [string, string]; intro?: string; rows: [string, string][] };
  /** placeholder until the firm names the contact person per service and approves the quote */
  contactQuote: string;
  stepsTitle: ReactNode;
  stepsIntro: string;
  steps: { title: string; text: string }[];
  faq: { question: string; answer: string }[];
  /** blog article slugs */
  related: string[];
};

export const SERVICE_EXTRAS: Record<string, ServiceExtras> = {
  "erstellung-jahresabschluesse-finanzbuchfuehrungen": {
    occasions: [
      {
        title: "Sie gründen eine GmbH oder UG",
        text: "Ab dem ersten Geschäftsjahr gelten Bilanzierungs-, Offenlegungs- und E-Bilanz-Pflichten — wir richten Buchführung und Abschluss von Anfang an richtig ein.",
      },
      {
        title: "Ihr Unternehmen wächst",
        text: "Mit steigendem Umsatz wird die Buchführung umfangreicher. Wir übernehmen sie, damit Sie sich auf Ihr Geschäft konzentrieren können.",
      },
      {
        title: "Sie brauchen belastbare Zahlen",
        text: "Für Bankgespräche, Investitionen oder Gesellschafterentscheidungen liefern wir aktuelle Auswertungen und einen erläuterten Abschluss.",
      },
      {
        title: "Sie wechseln den Steuerberater",
        text: "Wir übernehmen Ihre Daten aus DATEV und führen die Buchführung ohne Lücke fort — rückständige Abschlüsse holen wir nach.",
      },
    ],
    scope: [
      {
        title: "Jahresabschluss",
        items: [
          "Bilanz, Gewinn- und Verlustrechnung, bei Kapitalgesellschaften mit Anhang",
          "Steueroptimierte Nutzung von Ansatz- und Bewertungswahlrechten",
          "Übermittlung der E-Bilanz an das Finanzamt",
          "Offenlegung im Unternehmensregister",
          "Abschlussbesprechung mit Vorjahresvergleich",
        ],
      },
      {
        title: "Laufende Finanzbuchführung",
        items: [
          "Monatliche Buchführung digital über DATEV",
          "Anbindung von Bank, Kasse und Rechnungsprogramm per Schnittstelle",
          "Betriebswirtschaftliche Auswertung (BWA) jeden Monat",
          "Umsatzsteuer-Voranmeldungen",
          "GoBD-konforme, revisionssichere Archivierung",
        ],
      },
      {
        title: "Lohnbuchhaltung (auf Wunsch)",
        items: [
          "Monatliche Abrechnungen und Lohnjournal",
          "Meldungen an Finanzämter und Krankenkassen",
          "Versand der Abrechnungen an Ihre Mitarbeiter",
          "Begleitung bei Lohnsteuer- und Sozialversicherungsprüfungen",
        ],
      },
    ],
    facts: {
      eyebrow: "Fristen",
      title: ["Fristen", "im Überblick"],
      intro: "Für Kapitalgesellschaften mit Geschäftsjahr = Kalenderjahr. Wir behalten alle Termine für Sie im Blick.",
      rows: [
        ["Aufstellung des Jahresabschlusses", "Große und mittelgroße Kapitalgesellschaften: 3 Monate nach dem Stichtag, kleine bis zu 6 Monate (§ 264 HGB)."],
        ["Offenlegung im Unternehmensregister", "Spätestens 12 Monate nach dem Stichtag (§ 325 HGB) — bei Verspätung drohen Ordnungsgelder."],
        ["Steuererklärungen und E-Bilanz", "Mit Steuerberater gilt eine verlängerte Abgabefrist; wir planen sie mit Ihnen und erinnern rechtzeitig an fehlende Unterlagen."],
        ["Umsatzsteuer-Voranmeldung", "Monatlich oder vierteljährlich bis zum 10. des Folgemonats, mit Dauerfristverlängerung einen Monat später."],
      ],
    },
    contactQuote:
      "Ein guter Jahresabschluss beantwortet nicht nur die Fragen des Finanzamts, sondern auch Ihre eigenen. Deshalb besprechen wir jeden Abschluss persönlich mit Ihnen.",
    stepsTitle: "Vom Beleg zum Abschluss",
    stepsIntro: "Vom ersten Gespräch bis zur Abschlussbesprechung — klar geregelt.",
    steps: [
      { title: "Erstgespräch und Bestandsaufnahme", text: "Wir klären Rechtsform, Umfang der Buchführung und Ihre Fristen." },
      { title: "Digitale Anbindung", text: "Bankkonten, Kasse und Rechnungsprogramm werden über DATEV angebunden; Belege reichen Sie digital ein." },
      { title: "Laufende Buchführung", text: "Monatlich gebucht, mit BWA und Umsatzsteuer-Voranmeldungen." },
      { title: "Jahresabschluss und E-Bilanz", text: "Erstellung, steuerliche Optimierung und Übermittlung an das Finanzamt." },
      { title: "Abschlussbesprechung", text: "Wir erläutern Ihre Zahlen und besprechen Gestaltungsmöglichkeiten für das neue Jahr." },
    ],
    faq: [
      {
        question: "Was kostet die Erstellung des Jahresabschlusses?",
        answer:
          "Unsere Vergütung richtet sich nach der Steuerberatervergütungsverordnung (StBVV) und hängt vor allem von Bilanzsumme und Umsatz ab. Nach dem Erstgespräch erhalten Sie ein schriftliches Angebot — für die laufende Buchführung auf Wunsch als monatliche Pauschale.",
      },
      {
        question: "Wie kommen meine Belege zu Ihnen?",
        answer:
          "Am einfachsten digital über DATEV Unternehmen online — per Upload, Scanner oder automatisch aus dem Bankkonto. Wer lieber mit Papier arbeitet, kann uns die Unterlagen weiterhin bringen oder schicken.",
      },
      {
        question: "Welche Unterlagen brauchen Sie für den Jahresabschluss?",
        answer:
          "Kontoauszüge, Eingangs- und Ausgangsrechnungen, Kassenbuch, Inventur- bzw. Bestandslisten, Darlehens- und Leasingverträge sowie Angaben zu offenen Forderungen und Verbindlichkeiten. Sie erhalten von uns eine Checkliste.",
      },
      {
        question: "Muss ich als Einzelunternehmer bilanzieren?",
        answer:
          "Erst ab bestimmten Grenzen — seit 2024 ab 800.000 € Umsatz oder 80.000 € Gewinn im Jahr. Darunter genügt in der Regel eine Einnahmen-Überschuss-Rechnung, die wir ebenfalls für Sie erstellen.",
      },
      {
        question: "Können Sie auch rückständige Jahresabschlüsse erstellen?",
        answer:
          "Ja. Wir holen fehlende Abschlüsse nach und stimmen das Vorgehen mit dem Finanzamt ab — je früher, desto besser, denn eine verspätete Offenlegung kann Ordnungsgelder nach sich ziehen.",
      },
      {
        question: "Übernehmen Sie auch die Lohnabrechnung?",
        answer:
          "Ja — von der monatlichen Abrechnung über Meldungen an Sozialversicherung und Finanzamt bis zur Beratung zu steuerfreien Zusatzleistungen für Ihr Team.",
      },
    ],
    related: ["jahresabschluss-fristen-unterlagen", "gobd-ordnung-digitale-buchhaltung", "datev-unternehmen-online-belege-digital"],
  },
};
