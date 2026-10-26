/**
 * Content of the seven service pages (/leistungen/<slug>/), in the order of the Leistungen block.
 * Sources: the service texts of the current site ahlhoff.de (Steuerberatung für Unternehmen / Privatpersonen,
 * Unternehmensberatung, DATEV Unternehmen online, Digitale Beratung) and the Spezialgebiete of the homepage.
 */
export type ServiceContent = {
  slug: string;
  title: string;
  /** the end of the title shown in blue in the H1 (homepage style: "… die <blue>mitdenkt</blue>") */
  titleAccent: string;
  /** short claim, as on the homepage card */
  claim: string;
  /** meta description */
  description: string;
  /** H2 of the overview section: [lead, blue accent] — one per service */
  overviewTitle: [string, string];
  icon: string;
  image: { src: string; alt: string };
  intro: string[];
};

export const SERVICE_PAGES: ServiceContent[] = [
  {
    slug: "erstellung-jahresabschluesse-finanzbuchfuehrungen",
    title: "Erstellung von Jahresabschlüssen und Finanzbuchführungen",
    titleAccent: "Jahresabschlüssen und Finanzbuchführungen",
    claim: "Steueroptimiert unter Verwendung digitaler Schnittstellen.",
    description:
      "Jahresabschluss und Finanzbuchführung — steueroptimiert, fristgerecht und digital über DATEV-Schnittstellen. Auf Wunsch inklusive Lohnbuchhaltung.",
    overviewTitle: ["Zahlen, auf die Sie", "bauen können"],
    icon: "/images/services/icon-jahresabschluss.svg",
    image: { src: "/images/services/erstellung-jahresabschluesse-finanzbuchfuehrungen.jpg", alt: "Beraterin prüft Unterlagen mit Taschenrechner und Laptop" },
    intro: [
      "Ein Jahresabschluss ist mehr als eine Pflicht: Er ist die Grundlage für Ihre Steuererklärungen, für Gespräche mit Banken und für Ihre nächsten Entscheidungen. Wir erstellen ihn steueroptimiert — Ansatz- und Bewertungswahlrechte nutzen wir gezielt zu Ihren Gunsten.",
      "Die laufende Finanzbuchführung läuft digital über DATEV: Bankkonten, Kasse und Rechnungsprogramm sind per Schnittstelle angebunden, Ihre Zahlen stehen zeitnah zur Verfügung. Auf Wunsch übernehmen wir auch die Lohnbuchhaltung.",
    ],
  },
  {
    slug: "planung-holdingmodelle",
    title: "Planung von Holdingmodellen",
    titleAccent: "Holdingmodellen",
    claim: "Steueroptimale Unternehmensstrukturen aufbauen und langfristig absichern.",
    description:
      "Holding-GmbH, Anteilstausch und Rechtsformwahl: Wir entwickeln Unternehmensstrukturen, die Gewinne steuerlich optimal vereinnahmen und Ihr Vermögen absichern.",
    overviewTitle: ["Die richtige Struktur", "für Ihr Vermögen"],
    icon: "/images/services/icon-holding.svg",
    image: { src: "/images/services/planung-holdingmodelle.jpg", alt: "Vier Geschäftsführer besprechen Finanzauswertungen" },
    intro: [
      "Die richtige Struktur entscheidet darüber, wie viel vom Unternehmensgewinn am Ende bei Ihnen ankommt. Eine Holding-GmbH ermöglicht die steuerbegünstigte Vereinnahmung von Ausschüttungen und Veräußerungsgewinnen und schützt das operative Vermögen.",
      "Auf Basis Ihrer Zahlen und Ziele vergleichen wir die Steuerbelastung der möglichen Rechtsformen und setzen die passende Struktur gemeinsam mit Ihnen um — von der Konzeption bis zur Abstimmung mit dem Finanzamt.",
    ],
  },
  {
    slug: "steuergestaltung-kapitalgesellschaften",
    title: "Steuergestaltung für Kapitalgesellschaften",
    titleAccent: "Kapitalgesellschaften",
    claim: "Laufende Optimierung und strategische Beratung für Kapitalgesellschaften.",
    description:
      "Betriebliche Steuererklärungen, Steuersparmodelle und Betriebsprüfungen: laufende steuerliche Optimierung für GmbH und Gesellschafter-Geschäftsführer.",
    overviewTitle: ["Steuerlast senken —", "mit System"],
    icon: "/images/services/icon-steuergestaltung.svg",
    image: { src: "/images/services/steuergestaltung-kapitalgesellschaften.jpg", alt: "Berater und Geschäftsführerin analysieren Diagramme" },
    intro: [
      "Wir möchten zukunftsorientiert für Sie tätig werden: Auf Basis der Vergangenheitsdaten und vor dem Hintergrund der wirtschaftlichen Entwicklung entwickeln wir ein steuerliches Konzept, das auf Ihre GmbH zugeschnitten ist und die Steuerbelastung von Gesellschaft und Gesellschaftern dauerhaft senkt.",
      "Dazu gehören die laufenden betrieblichen Steuererklärungen ebenso wie die Gestaltung von Geschäftsführervergütung, Mitarbeiter-Benefits und die Begleitung bei Betriebsprüfungen.",
    ],
  },
  {
    slug: "unternehmensnachfolge",
    title: "Unternehmensnachfolge",
    titleAccent: "Unternehmensnachfolge",
    claim: "Schenkungs- und Erbschaftsteuer gezielt minimieren.",
    description:
      "Unternehmensnachfolge mit Plan: Bewertung, Übertragung und erbschaft- und schenkungsteuerliche Gestaltung — damit Ihr Lebenswerk in guten Händen bleibt.",
    overviewTitle: ["Ihr Lebenswerk", "in guten Händen"],
    icon: "/images/services/icon-nachfolge.svg",
    image: { src: "/images/services/unternehmensnachfolge.jpg", alt: "Älteres Unternehmerpaar im Gespräch mit einem Berater" },
    intro: [
      "Eine Unternehmensnachfolge braucht Zeit und eine Struktur, die steuerlich wie familiär trägt. Wir begleiten Sie von der ersten Bestandsaufnahme bis zur Übertragung — innerhalb der Familie oder an externe Nachfolger.",
      "Dabei verbinden wir die Unternehmensbewertung mit der erbschaft- und schenkungsteuerlichen Gestaltung und der passenden Gesellschaftsstruktur — bis hin zur Gründung eines Familienpools, über den Vermögen gebündelt und steuergünstig übertragen wird.",
    ],
  },
  {
    slug: "steuerberatung-privatpersonen",
    title: "Steuerberatung Privatpersonen",
    titleAccent: "Privatpersonen",
    claim: "Für Unternehmer, Immobilienbesitzer und Führungskräfte, die bestehende Steuergesetze optimal ausschöpfen möchten.",
    description:
      "Einkommensteuer für Unternehmer, Immobilienbesitzer und Führungskräfte: Erklärung, Bescheidprüfung und Immobilienberatung — damit Sie bestehende Steuergesetze optimal ausschöpfen.",
    overviewTitle: ["Ihre Steuern,", "optimal ausgeschöpft"],
    icon: "/images/services/icon-privat.svg",
    image: { src: "/images/services/steuerberatung-privatpersonen.jpg", alt: "Paar unterschreibt im Beratungsgespräch" },
    intro: [
      "Für Unternehmer, Immobilienbesitzer und Führungskräfte ist die Einkommensteuererklärung selten Routine: Gehalt, Ausschüttungen, Kapitalerträge und Mieteinnahmen greifen ineinander. Wir erstellen Ihre Erklärung, übernehmen die Kommunikation mit dem Finanzamt und schöpfen die bestehenden Steuergesetze für Sie aus.",
      "Bei Immobilien begleiten wir Erwerb, Sanierung und Vermietung steuerlich — von erhöhten Abschreibungen bis zur Frage, wann ein gewerblicher Grundstückshandel droht.",
    ],
  },
  {
    slug: "digitale-prozessoptimierung",
    title: "Digitale Prozessoptimierung",
    titleAccent: "Prozessoptimierung",
    claim: "Beratung in allen Bereichen der Digitalisierung unter Anwendung moderner KI-Technologie.",
    description:
      "DATEV Unternehmen online, KI-gestützte Belegverarbeitung und digitale Beratung: Wir digitalisieren Ihre Buchhaltung — für schnellere Zahlen und weniger Papier.",
    overviewTitle: ["Weniger Papier,", "schnellere Zahlen"],
    icon: "/images/services/icon-digital.svg",
    image: { src: "/images/services/digitale-prozessoptimierung.jpg", alt: "Mitarbeiterin mit Smartphone, Laptop und Belegen am Schreibtisch" },
    intro: [
      "Digitalisierung ist unser Anspruch — und Ihre Chance. Mit DATEV Unternehmen online tauschen Sie Belege und Daten für Buchführung und Lohn über die DATEV-Cloud mit uns aus; wir erledigen die Buchhaltung und stellen Ihnen die Auswertungen bereit.",
      "Wo es sinnvoll ist, setzen wir KI-gestützte Werkzeuge ein — etwa für die automatische Belegerkennung und Buchungsvorschläge. Beratungen führen wir auf Wunsch per Videokonferenz, ausschließlich über Plattformen mit Ende-zu-Ende-Verschlüsselung.",
    ],
  },
  {
    slug: "betriebswirtschaftliche-beratung",
    title: "Betriebswirtschaftliche Beratung",
    titleAccent: "Beratung",
    claim: "Analyse und Optimierung der Kostenstruktur, Kosten- und Leistungsrechnung, Rentabilitäts-, Kosten- und Finanzplanung.",
    description:
      "Analyse der Kostenstruktur, Kosten- und Leistungsrechnung sowie Rentabilitäts-, Kosten- und Finanzplanung — für fundierte unternehmerische Entscheidungen auf Basis Ihrer Zahlen.",
    overviewTitle: ["Entscheidungen", "auf Basis von Zahlen"],
    icon: "/images/services/icon-betriebswirtschaft.svg",
    image: { src: "/images/services/betriebswirtschaftliche-beratung.jpg", alt: "Controllerin vor einem Bildschirm mit Diagrammen" },
    intro: [
      "Steuerberatung endet für uns nicht bei der Steuererklärung. Aus Ihrer Buchführung und Ihrem Jahresabschluss wissen wir, wie Ihr Unternehmen wirtschaftlich dasteht — diese Zahlen nutzen wir, um Sie bei Ihren Entscheidungen zu unterstützen.",
      "Wir analysieren Ihre Kostenstruktur, bauen eine Kosten- und Leistungsrechnung auf und erstellen Rentabilitäts-, Kosten- und Finanzpläne — als Grundlage für Investitionen, Gespräche mit Banken und die strategische Planung.",
    ],
  },
];

export const serviceBySlug = (slug: string) => SERVICE_PAGES.find((s) => s.slug === slug);

/**
 * Service page blocks (competitor review): occasions, concrete scope,
 * the service's own process, longer FAQ (incl. fees), related articles.
 */
export type ServiceExtras = {
  occasions: { title: string; text: string }[];
  /** `icon`: an icon that exists on the site; without it the ring stays empty (new icons follow) */
  scope: { title: string; icon?: string; items: string[] }[];
  /** [lead, blue accent] */
  stepsTitle: [string, string];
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
        icon: "/images/services/icon-jahresabschluss.svg",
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
        icon: "/images/services/icon-finanzbuchfuehrung.svg",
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
        icon: "/images/services/icon-lohn.svg",
        items: [
          "Monatliche Abrechnungen und Lohnjournal",
          "Meldungen an Finanzämter und Krankenkassen",
          "Versand der Abrechnungen an Ihre Mitarbeiter",
          "Begleitung bei Lohnsteuer- und Sozialversicherungsprüfungen",
        ],
      },
    ],
    stepsTitle: ["Vom Beleg", "zum Abschluss"],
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
  "planung-holdingmodelle": {
    occasions: [
      {
        title: "Ihre GmbH erzielt Gewinne, die Sie nicht privat benötigen",
        text: "Über eine Holding bleiben Ausschüttungen weitgehend steuerfrei im Unternehmensverbund und stehen für Investitionen bereit.",
      },
      {
        title: "Sie planen einen Verkauf oder Exit",
        text: "Gewinne aus dem Verkauf von GmbH-Anteilen sind auf Ebene der Holding zu 95 % steuerfrei — die Struktur sollte rechtzeitig stehen.",
      },
      {
        title: "Sie halten mehrere Beteiligungen",
        text: "Eine Holding bündelt Beteiligungen, trennt Risiken und vereinfacht Finanzierung und Verwaltung.",
      },
      {
        title: "Sie bereiten die Nachfolge vor",
        text: "Mit einer Holding lassen sich Anteile gezielt übertragen und Vermögen in der Familie halten.",
      },
    ],
    scope: [
      {
        title: "Holding-Gestaltung",
        icon: "/images/specializations/icon-holding.svg",
        items: [
          "Konzeption und Errichtung der Holding-GmbH",
          "Gestaltung von Gewinnabführungs- und Beherrschungsverträgen",
          "Nachträgliche Holding per Anteilstausch",
          "Vorbereitung auf Nachfolge- oder Exit-Szenarien",
          "Laufende Betreuung aller Gesellschaften aus einer Hand",
        ],
      },
      {
        title: "Rechtsform & Umwandlung",
        icon: "/images/specializations/icon-einbringung.svg",
        items: [
          "Steuerbelastungsvergleich nach Rechtsformen",
          "Einbringung eines Einzelunternehmens in eine GmbH (§ 20 UmwStG)",
          "Umwandlungen, Verschmelzungen und Abspaltungen",
          "Gestaltung von Gesellschaftsverträgen unter steuerlichen Gesichtspunkten",
        ],
      },
    ],
    stepsTitle: ["Von der Idee", "zur Holding"],
    stepsIntro: "Sorgfältig geplant, steuerneutral umgesetzt.",
    steps: [
      {
        title: "Erstgespräch und Zielbild",
        text: "Wir besprechen Ihre Ziele: Reinvestition, Verkauf, Nachfolge oder Absicherung.",
      },
      {
        title: "Steuerbelastungsvergleich",
        text: "Wir rechnen die Varianten mit Ihren Zahlen durch — inklusive der laufenden Kosten einer zusätzlichen Gesellschaft.",
      },
      {
        title: "Konzept und Abstimmung",
        text: "Wir stimmen die Struktur mit Ihnen, Ihrem Notar und bei Bedarf mit dem Finanzamt ab.",
      },
      {
        title: "Umsetzung",
        text: "Gründung der Holding und Einbringung bzw. Anteilstausch — mit Blick auf Sperrfristen.",
      },
      {
        title: "Laufende Betreuung",
        text: "Buchführung, Jahresabschlüsse und Steuererklärungen für alle Gesellschaften aus einer Hand.",
      },
    ],
    faq: [
      {
        question: "Was kostet die Gründung einer Holding?",
        answer: "Unsere Beratung rechnen wir nach der Steuerberatervergütungsverordnung (StBVV) bzw. nach Vereinbarung ab; hinzu kommen Notar- und Registerkosten sowie das Stammkapital der neuen GmbH. Nach dem Erstgespräch erhalten Sie ein schriftliches Angebot.",
      },
      {
        question: "Ab wann lohnt sich eine Holding?",
        answer: "Typischerweise, wenn Ihre GmbH nachhaltig Gewinne erzielt, die Sie nicht privat benötigen, oder wenn Beteiligungen, Investitionen oder ein späterer Verkauf geplant sind. Wir rechnen das für Ihren Fall konkret durch.",
      },
      {
        question: "Kann ich eine bestehende GmbH nachträglich in eine Holding einbringen?",
        answer: "Ja, meist steuerneutral über eine Einbringung oder einen Anteilstausch. Sperrfristen und Bewertungsfragen müssen dabei sorgfältig beachtet werden.",
      },
      {
        question: "Gibt es Sperrfristen?",
        answer: "Ja. Werden Anteile im Wege des Anteilstauschs eingebracht, gilt in der Regel eine Sperrfrist von sieben Jahren; ein Verkauf innerhalb dieser Zeit kann rückwirkend Steuern auslösen. Wir planen die Struktur deshalb mit Blick auf Ihre Ziele.",
      },
      {
        question: "Welche laufenden Kosten entstehen?",
        answer: "Eine zusätzliche Gesellschaft bedeutet eigene Buchführung, Jahresabschluss und Steuererklärungen. Diese Kosten stellen wir dem Steuervorteil gegenüber, bevor Sie entscheiden.",
      },
      {
        question: "Brauche ich für die Holding einen Notar?",
        answer: "Ja. Die Gründung einer GmbH und die Übertragung von GmbH-Anteilen müssen notariell beurkundet werden. Wir arbeiten dazu mit Ihrem Notar zusammen oder empfehlen Ihnen erfahrene Partner.",
      },
    ],
    related: [
      "holding-gmbh-wann-lohnt-sie-sich",
      "freiberufler-gmbh-oder-einzelpraxis",
      "unternehmensnachfolge-frueh-planen",
    ],
  },
  "steuergestaltung-kapitalgesellschaften": {
    occasions: [
      {
        title: "Ihre GmbH ist profitabel",
        text: "Wir prüfen laufend, wie Gewinne steuergünstig verwendet werden — als Gehalt, Ausschüttung oder Investition.",
      },
      {
        title: "Sie sind Gesellschafter-Geschäftsführer",
        text: "Gehalt, Tantieme und Pensionszusage müssen angemessen sein, sonst droht eine verdeckte Gewinnausschüttung.",
      },
      {
        title: "Eine Betriebsprüfung steht an",
        text: "Wir bereiten die Prüfung vor, begleiten die Gespräche und vertreten Sie im Einspruchsverfahren.",
      },
      {
        title: "Sie möchten Ihr Team steuergünstig belohnen",
        text: "Sachbezüge, Zuschüsse und Benefits gestalten wir so, dass mehr netto ankommt.",
      },
    ],
    scope: [
      {
        title: "Laufende Beratung",
        icon: "/images/services/icon-steuergestaltung.svg",
        items: [
          "Erstellung der betrieblichen Steuererklärungen",
          "Konzeption von Steuersparmodellen",
          "Steueroptimierte Mitarbeiter-Benefits (§ 37b EStG, Sachbezüge)",
          "Internationales Steuerrecht",
        ],
      },
      {
        title: "Prüfung & Verfahren",
        icon: "/images/services/icon-pruefung.svg",
        items: [
          "Mitwirkung bei Betriebsprüfungen",
          "Prüfung von Steuerbescheiden und Einsprüche",
          "Prozessführung vor Finanzgerichten",
          "Abstimmung mit dem Finanzamt",
        ],
      },
    ],
    stepsTitle: ["Laufend beraten,", "nicht nur einmal"],
    stepsIntro: "Steuergestaltung ist kein Projekt, sondern ein laufender Prozess.",
    steps: [
      {
        title: "Bestandsaufnahme",
        text: "Wir analysieren Abschlüsse, Verträge und Vergütungen Ihrer GmbH und ihrer Gesellschafter.",
      },
      {
        title: "Gestaltungskonzept",
        text: "Wir zeigen auf, wo sich die Steuerbelastung senken lässt — mit Zahlen für Ihren Fall.",
      },
      {
        title: "Umsetzung",
        text: "Verträge, Vergütungen und Benefits passen wir gemeinsam mit Ihnen an.",
      },
      {
        title: "Laufende Erklärungen",
        text: "Körperschaft-, Gewerbe- und Umsatzsteuererklärungen erstellen wir fristgerecht.",
      },
      {
        title: "Jährliche Überprüfung",
        text: "Mindestens einmal im Jahr prüfen wir, ob die Gestaltung noch zu Ihrer Situation und zur Rechtslage passt.",
      },
    ],
    faq: [
      {
        question: "Was kostet die laufende steuerliche Betreuung einer GmbH?",
        answer: "Die Vergütung richtet sich nach der StBVV und dem Umfang — etwa nach Umsatz, Bilanzsumme und Zahl der Erklärungen. Nach dem Erstgespräch erhalten Sie ein schriftliches Angebot; laufende Leistungen vereinbaren wir auf Wunsch pauschal.",
      },
      {
        question: "Wie hoch sollte mein Geschäftsführergehalt sein?",
        answer: "Es muss angemessen sein, sonst droht eine verdeckte Gewinnausschüttung. Wir finden die Balance zwischen Gehalt, Tantieme, Pensionszusagen und Ausschüttung, die insgesamt am wenigsten Steuern kostet.",
      },
      {
        question: "Was ist eine verdeckte Gewinnausschüttung?",
        answer: "Eine Vergütung oder ein Vorteil an Gesellschafter, der einem Fremdvergleich nicht standhält — etwa ein zu hohes Gehalt oder ein zinsloses Darlehen. Das Finanzamt behandelt ihn wie eine Ausschüttung. Wir gestalten Verträge so, dass es dazu nicht kommt.",
      },
      {
        question: "Begleiten Sie uns bei einer Betriebsprüfung?",
        answer: "Ja. Wir bereiten die Prüfung mit Ihnen vor, sind bei Gesprächen mit dem Prüfer dabei und vertreten Sie in Einspruchsverfahren.",
      },
      {
        question: "Prüfen Sie auch die Steuerbescheide der GmbH?",
        answer: "Ja. Jeden Bescheid gleichen wir mit der Erklärung ab und legen bei Abweichungen fristgerecht Einspruch ein.",
      },
      {
        question: "Wie oft sprechen wir über Gestaltungsmöglichkeiten?",
        answer: "Mindestens einmal im Jahr im Rahmen der Abschlussbesprechung — und immer dann, wenn sich bei Ihnen oder im Steuerrecht etwas Wesentliches ändert.",
      },
    ],
    related: [
      "sachbezuege-mitarbeiter-steuerfrei-belohnen",
      "firmenwagen-ein-prozent-oder-fahrtenbuch",
      "investitionsabzugsbetrag-steuern-sparen",
    ],
  },
  "unternehmensnachfolge": {
    occasions: [
      {
        title: "Sie möchten Ihr Unternehmen in der Familie übergeben",
        text: "Wir planen Schenkung oder Erbfolge so, dass Freibeträge und Verschonungsregeln optimal genutzt werden.",
      },
      {
        title: "Sie suchen einen externen Nachfolger",
        text: "Mit einer fundierten Bewertung und der passenden Struktur gehen Sie gut vorbereitet in den Verkauf.",
      },
      {
        title: "Sie möchten Vermögen frühzeitig übertragen",
        text: "Freibeträge stehen alle zehn Jahre neu zur Verfügung — wer früh beginnt, kann sie mehrfach nutzen.",
      },
      {
        title: "Sie möchten Familienvermögen bündeln",
        text: "Über einen Familienpool lässt sich Vermögen gemeinsam verwalten und schrittweise steuergünstig übertragen.",
      },
    ],
    scope: [
      {
        title: "Nachfolge & Übertragung",
        icon: "/images/specializations/icon-6.svg",
        items: [
          "Erbschaft- und Schenkungsteuer",
          "Übertragung von Anteilen unter Nießbrauchsvorbehalt",
          "Gestaltung von Gesellschaftsverträgen unterschiedlicher Rechtsformen",
          "Nutzung erbschaft- und schenkungsteuerlicher Begünstigungen",
        ],
      },
      {
        title: "Betriebswirtschaftliche Begleitung",
        icon: "/images/services/icon-betriebswirtschaft.svg",
        items: [
          "Unternehmensbewertung",
          "Familienpool: Vermögen bündeln und steuergünstig übertragen",
          "Rentabilitäts- und Liquiditätsplanung",
          "Umstrukturierung vor der Übergabe",
        ],
      },
    ],
    stepsTitle: ["Nachfolge", "mit Plan"],
    stepsIntro: "Frühzeitig beginnen, Schritt für Schritt übergeben.",
    steps: [
      {
        title: "Erstgespräch und Ziele",
        text: "Wer soll übernehmen, wann und zu welchen Bedingungen? Wir klären Ihre Ziele.",
      },
      {
        title: "Unternehmensbewertung",
        text: "Aus Jahresabschlüssen und Planung ermitteln wir einen belastbaren Unternehmenswert.",
      },
      {
        title: "Steuerliches Konzept",
        text: "Wir vergleichen Schenkung, Erbfolge und Verkauf und nutzen Freibeträge und Begünstigungen.",
      },
      {
        title: "Umsetzung mit Notar und Anwalt",
        text: "Verträge und Übertragungen stimmen wir eng mit Ihren Rechtsberatern ab.",
      },
      {
        title: "Begleitung nach der Übergabe",
        text: "Wir behalten Fristen wie Behaltensfristen im Blick und betreuen Übergeber und Nachfolger weiter.",
      },
    ],
    faq: [
      {
        question: "Was kostet die Beratung zur Unternehmensnachfolge?",
        answer: "Das hängt vom Umfang ab — von der ersten Analyse bis zur vollständigen Begleitung. Wir rechnen nach der StBVV oder einer Vergütungsvereinbarung ab und nennen Ihnen nach dem Erstgespräch ein schriftliches Angebot.",
      },
      {
        question: "Wann sollte ich mit der Nachfolgeplanung beginnen?",
        answer: "Idealerweise fünf bis zehn Jahre vor der geplanten Übergabe. Freibeträge stehen alle zehn Jahre neu zur Verfügung, und viele Verschonungsregeln setzen Fristen voraus.",
      },
      {
        question: "Wie wird der Wert meines Unternehmens ermittelt?",
        answer: "Wir erstellen eine fundierte Unternehmensbewertung nach anerkannten Verfahren — als Grundlage für Verhandlungen, für die Erbschaft- und Schenkungsteuer und für eine faire Lösung in der Familie.",
      },
      {
        question: "Was ist ein Familienpool?",
        answer: "Eine Gesellschaft — meist eine vermögensverwaltende GbR oder KG —, in die Vermögen eingebracht und an der Familienmitglieder beteiligt werden. So lässt sich Vermögen gemeinsam verwalten und schrittweise übertragen, oft unter Nießbrauchsvorbehalt.",
      },
      {
        question: "Was passiert, wenn ich keine Nachfolgeregelung treffe?",
        answer: "Dann gilt die gesetzliche Erbfolge. Das kann zu ungewollten Beteiligungen, Streit in der Familie und einer höheren Steuerlast führen — vor allem, wenn Verschonungsregeln für Betriebsvermögen ungenutzt bleiben.",
      },
      {
        question: "Arbeiten Sie mit Notaren und Rechtsanwälten zusammen?",
        answer: "Ja. Gesellschaftsvertrag, Testament und steuerliche Gestaltung stimmen wir eng mit Ihren Rechtsberatern ab — oder empfehlen Ihnen erfahrene Partner.",
      },
    ],
    related: [
      "unternehmensnachfolge-frueh-planen",
      "erbschaft-schenkung-freibetraege-nutzen",
      "holding-gmbh-wann-lohnt-sie-sich",
    ],
  },
  "steuerberatung-privatpersonen": {
    occasions: [
      {
        title: "Sie haben mehrere Einkunftsarten",
        text: "Gehalt, Ausschüttungen, Kapitalerträge und Mieteinnahmen greifen ineinander — wir behalten das Zusammenspiel im Blick.",
      },
      {
        title: "Sie besitzen oder kaufen Immobilien",
        text: "Bei Erwerb, Sanierung und Vermietung nutzen wir Abschreibungen und vermeiden Fallstricke.",
      },
      {
        title: "Sie sind Führungskraft mit hohem Einkommen",
        text: "Werbungskosten, Sonderausgaben und Vorsorgeaufwendungen setzen wir vollständig an.",
      },
      {
        title: "Ihr Steuerbescheid stimmt nicht",
        text: "Wir prüfen ihn und legen bei Abweichungen fristgerecht Einspruch ein.",
      },
    ],
    scope: [
      {
        title: "Steuererklärung & Bescheid",
        icon: "/images/services/icon-privat.svg",
        items: [
          "Einkommensteuererklärung inklusive aller Anlagen",
          "Kapitalvermögen und Günstigerprüfung",
          "Prüfung des Steuerbescheids, Einspruch bei Abweichungen",
          "Anpassung der Vorauszahlungen",
        ],
      },
      {
        title: "Immobilien",
        icon: "/images/specializations/icon-7.svg",
        items: [
          "Erhöhte Abschreibungen (§§ 7h, 7i, 7b EStG)",
          "Anschaffungs- vs. Herstellungskosten bei Sanierungen",
          "Vermeidung eines gewerblichen Grundstückshandels",
          "Vermietung und Verpachtung, Instandhaltungsaufwendungen",
        ],
      },
    ],
    stepsTitle: ["Ihre Erklärung,", "wenig Aufwand"],
    stepsIntro: "Wir kümmern uns — Sie liefern nur die Unterlagen.",
    steps: [
      {
        title: "Erstgespräch",
        text: "Wir klären Ihre Einkunftsarten, Immobilien und Besonderheiten.",
      },
      {
        title: "Checkliste und Unterlagen",
        text: "Sie erhalten eine persönliche Checkliste und reichen die Unterlagen digital oder auf Papier ein.",
      },
      {
        title: "Erstellung der Erklärung",
        text: "Wir erstellen Ihre Einkommensteuererklärung mit allen Anlagen.",
      },
      {
        title: "Besprechung vor der Abgabe",
        text: "Wir gehen alle Punkte mit Ihnen durch und nennen Ihnen die zu erwartende Steuerbelastung.",
      },
      {
        title: "Bescheidprüfung",
        text: "Jeden Bescheid gleichen wir mit der Erklärung ab — bei Abweichungen legen wir Einspruch ein.",
      },
    ],
    faq: [
      {
        question: "Was kostet die Einkommensteuererklärung beim Steuerberater?",
        answer: "Die Vergütung richtet sich nach der StBVV und hängt vor allem von der Höhe Ihrer Einkünfte und der Zahl der Anlagen ab. Nach dem Erstgespräch erhalten Sie ein schriftliches Angebot.",
      },
      {
        question: "Lohnt sich ein Steuerberater auch für meine Einkommensteuererklärung?",
        answer: "Gerade bei mehreren Einkunftsarten — etwa Gehalt, Beteiligungen und Vermietung — finden wir regelmäßig Abzüge und Gestaltungen, die die Kosten der Beratung deutlich übersteigen.",
      },
      {
        question: "Bis wann muss meine Steuererklärung abgegeben werden?",
        answer: "Wer seine Erklärung selbst erstellt, hat in der Regel bis zum 31. Juli des Folgejahres Zeit. Mit Steuerberater gilt eine längere Frist — wir planen sie mit Ihnen.",
      },
      {
        question: "Welche Unterlagen brauchen Sie von mir?",
        answer: "Je nach Situation Lohnsteuerbescheinigungen, Belege zu Werbungskosten und Sonderausgaben, Mietunterlagen und Kapitalerträge. Sie erhalten von uns eine persönliche Checkliste.",
      },
      {
        question: "Was ist ein gewerblicher Grundstückshandel?",
        answer: "Wer innerhalb von etwa fünf Jahren mehr als drei Objekte kauft und wieder verkauft, kann als gewerblicher Händler gelten — mit Gewerbe- und Einkommensteuer auf die Gewinne. Wir prüfen Ihre Pläne vorab.",
      },
      {
        question: "Prüfen Sie auch meinen Steuerbescheid?",
        answer: "Ja. Jeder Bescheid wird mit der Erklärung abgeglichen; bei Abweichungen legen wir für Sie Einspruch ein.",
      },
    ],
    related: [
      "steuererklaerung-diese-unterlagen-brauchen-wir",
      "handwerker-haushaltshilfe-steuern-sparen",
      "grundsteuer-bescheid-pruefen",
    ],
  },
  "digitale-prozessoptimierung": {
    occasions: [
      {
        title: "Sie arbeiten noch mit Pendelordnern",
        text: "Wir stellen Ihre Belegerfassung auf digital um — die Originale bleiben bei Ihnen.",
      },
      {
        title: "Sie möchten Ihre Zahlen schneller sehen",
        text: "Mit angebundenen Bankkonten und digitalen Belegen stehen Auswertungen zeitnah bereit.",
      },
      {
        title: "Die E-Rechnung kommt auf Sie zu",
        text: "Wir richten Empfang und Verarbeitung elektronischer Rechnungen gemeinsam mit Ihnen ein.",
      },
      {
        title: "Sie möchten ortsunabhängig zusammenarbeiten",
        text: "Belege, Abstimmungen und Beratungsgespräche laufen digital — auch über Standorte hinweg.",
      },
    ],
    scope: [
      {
        title: "Digitale Buchhaltung",
        icon: "/images/services/icon-digital.svg",
        items: [
          "DATEV Unternehmen online",
          "Digitale Belegübermittlung an die Kanzlei",
          "Einführung digitaler Belegerfassung und Schnittstellen",
          "KI-gestützte Belegerkennung und Buchungsvorschläge",
        ],
      },
      {
        title: "Digitale Zusammenarbeit",
        icon: "/images/services/icon-zusammenarbeit.svg",
        items: [
          "Beratung per Videokonferenz mit Ende-zu-Ende-Verschlüsselung",
          "Digitale Lohnprozesse und Mitarbeiter-Self-Service",
          "Individuelle Prozessanalyse und Umsetzungsbegleitung",
          "Schneller Zugriff auf betriebs- und personalwirtschaftliche Auswertungen",
        ],
      },
    ],
    stepsTitle: ["Schritt für Schritt", "digital"],
    stepsIntro: "Die Umstellung planen wir gemeinsam — ohne Unterbrechung im Tagesgeschäft.",
    steps: [
      {
        title: "Prozessanalyse",
        text: "Wir sehen uns an, wie Belege, Rechnungen und Zahlungen heute bei Ihnen laufen.",
      },
      {
        title: "Einrichtung",
        text: "DATEV Unternehmen online, Bankanbindung und Schnittstellen zu Ihrem Rechnungsprogramm richten wir ein.",
      },
      {
        title: "Schulung",
        text: "Wir zeigen Ihrem Team die neuen Abläufe — persönlich oder per Video.",
      },
      {
        title: "Umstellung",
        text: "Die Buchhaltung läuft digital weiter, ohne Lücke zum bisherigen Stand.",
      },
      {
        title: "Laufende Optimierung",
        text: "Wir prüfen regelmäßig, wo sich weitere Schritte automatisieren lassen.",
      },
    ],
    faq: [
      {
        question: "Was kostet die Umstellung auf digitale Buchhaltung?",
        answer: "Die Einrichtung rechnen wir nach Aufwand ab, die laufende Buchführung nach der StBVV bzw. einer Pauschale; hinzu kommen gegebenenfalls DATEV-Nutzungsentgelte. Im Erstgespräch schätzen wir den Aufwand für Ihr Unternehmen ein.",
      },
      {
        question: "Brauche ich spezielle Software?",
        answer: "Nein. DATEV Unternehmen online läuft im Browser. Wir richten den Zugang ein und binden Ihre Bankkonten und — wenn gewünscht — Ihr Rechnungsprogramm an.",
      },
      {
        question: "Wie sicher sind meine Daten?",
        answer: "Die Daten liegen in deutschen Rechenzentren der DATEV eG, verschlüsselt und revisionssicher archiviert.",
      },
      {
        question: "Muss ich Papierbelege weiter aufbewahren?",
        answer: "Grundsätzlich gelten die gesetzlichen Aufbewahrungsfristen. Werden Papierbelege nach einem dokumentierten Verfahren ersetzend gescannt, dürfen die Originale in vielen Fällen vernichtet werden — wir prüfen das für Ihre Belege.",
      },
      {
        question: "Welche Rolle spielt KI in Ihrer Buchhaltung?",
        answer: "KI-gestützte Werkzeuge erkennen Belege und schlagen Buchungen vor. Jede Buchung wird von uns geprüft — die Verantwortung bleibt bei uns.",
      },
      {
        question: "Wie lange dauert die Umstellung?",
        answer: "In der Regel wenige Wochen. Wir schulen Ihr Team und passen die Abläufe Schritt für Schritt an Ihren Betrieb an.",
      },
    ],
    related: [
      "datev-unternehmen-online-belege-digital",
      "e-rechnung-pflicht-was-unternehmen-jetzt-tun-sollten",
      "gobd-ordnung-digitale-buchhaltung",
    ],
  },
  "betriebswirtschaftliche-beratung": {
    occasions: [
      {
        title: "Sie planen eine Investition",
        text: "Rentabilitäts- und Finanzpläne zeigen, ob und wie sich die Investition trägt.",
      },
      {
        title: "Die Ergebnisse bleiben hinter den Erwartungen",
        text: "Wir analysieren Kostenstruktur und Deckungsbeiträge und zeigen, wo Sie ansetzen können.",
      },
      {
        title: "Ein Bankgespräch steht an",
        text: "Wir bereiten Planungen und Auswertungen so auf, dass sie als Grundlage für Finanzierungen dienen.",
      },
      {
        title: "Ihr Unternehmen wächst",
        text: "Mit einer Kosten- und Leistungsrechnung sehen Sie, welche Bereiche sich rechnen.",
      },
    ],
    scope: [
      {
        title: "Analyse & Kostenrechnung",
        icon: "/images/services/icon-betriebswirtschaft.svg",
        items: [
          "Analyse und Optimierung der Kostenstruktur",
          "Erstellung einer Kosten- und Leistungsrechnung",
          "Auswertung der betriebswirtschaftlichen Kennzahlen",
          "Vergleich mit Vorjahren und Planwerten",
        ],
      },
      {
        title: "Planung",
        icon: "/images/services/icon-planung.svg",
        items: [
          "Rentabilitätsplanung",
          "Kostenplanung",
          "Finanz- und Liquiditätsplanung",
          "Unterlagen für Banken und Investitionsentscheidungen",
        ],
      },
    ],
    stepsTitle: ["Von den Zahlen", "zur Entscheidung"],
    stepsIntro: "Strukturiert analysieren, realistisch planen.",
    steps: [
      {
        title: "Erstgespräch und Fragestellung",
        text: "Wir klären, welche Entscheidung ansteht und welche Zahlen Sie dafür brauchen.",
      },
      {
        title: "Analyse",
        text: "Aus Buchführung und Jahresabschluss analysieren wir Kostenstruktur und Kennzahlen.",
      },
      {
        title: "Planung",
        text: "Wir erstellen Rentabilitäts-, Kosten- und Finanzpläne — mit Ihren Annahmen.",
      },
      {
        title: "Besprechung",
        text: "Wir erläutern die Ergebnisse und zeigen Handlungsoptionen auf.",
      },
      {
        title: "Laufende Kontrolle",
        text: "Auf Wunsch vergleichen wir Plan und Ist regelmäßig und passen die Planung an.",
      },
    ],
    faq: [
      {
        question: "Was kostet eine betriebswirtschaftliche Beratung?",
        answer: "Die Beratung rechnen wir nach Zeitaufwand bzw. nach der StBVV ab. Nach dem Erstgespräch erhalten Sie ein schriftliches Angebot für Ihre Fragestellung.",
      },
      {
        question: "Für wen eignet sich eine betriebswirtschaftliche Beratung?",
        answer: "Für Unternehmen jeder Größe, die ihre Kosten kennen und ihre Entwicklung planen möchten — besonders vor Investitionen, bei Wachstum oder wenn die Ergebnisse hinter den Erwartungen bleiben.",
      },
      {
        question: "Was ist der Unterschied zur BWA?",
        answer: "Die betriebswirtschaftliche Auswertung zeigt, was war. In der Beratung schauen wir nach vorn: Wir planen, vergleichen Szenarien und leiten Entscheidungen ab.",
      },
      {
        question: "Welche Unterlagen brauchen Sie dafür?",
        answer: "In der Regel genügen Buchführung und Jahresabschluss. Betreuen wir Ihre Buchhaltung bereits, liegen uns die Zahlen vor, und wir können direkt beginnen.",
      },
      {
        question: "Unterstützen Sie auch bei Bankgesprächen?",
        answer: "Ja. Rentabilitäts- und Finanzpläne bereiten wir so auf, dass sie als Grundlage für Finanzierungsgespräche dienen.",
      },
      {
        question: "Wie oft sollte die Planung aktualisiert werden?",
        answer: "Mindestens einmal im Jahr — und immer dann, wenn sich wesentliche Annahmen ändern, etwa Umsatz, Kosten oder Finanzierung.",
      },
    ],
    related: [
      "investitionsabzugsbetrag-steuern-sparen",
      "jahresabschluss-fristen-unterlagen",
      "freiberufler-gmbh-oder-einzelpraxis",
    ],
  },
};
