/**
 * Blog / news articles. The current site loads its news dynamically, so these are PLACEHOLDER articles
 * written for the new design — the firm should review, replace or extend them before launch.
 * Body text is a list of simple blocks rendered in the site's prose style (`.prose-site`).
 */

export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string };

export type Article = {
  slug: string;
  title: string;
  category: Category;
  /** ISO date (YYYY-MM-DD) */
  date: string;
  /** minutes */
  readingTime: number;
  /** "Das Wichtigste in Kürze" — 3 key facts shown above the text */
  summary: string[];
  excerpt: string;
  image: { src: string; alt: string };
  body: ArticleBlock[];
};

export const CATEGORIES = ["Unternehmen", "Gestaltung", "Privatpersonen", "Digitalisierung"] as const;
export type Category = (typeof CATEGORIES)[number];

export const ARTICLES: Article[] = [
  {
    slug: "handwerker-haushaltshilfe-steuern-sparen",
    title: "Handwerker und Haushaltshilfe: So sparen Sie Steuern",
    category: "Privatpersonen",
    date: "2026-10-08",
    readingTime: 4,
    summary: [
      "20 % der Arbeitskosten werden direkt von der Steuer abgezogen — nicht nur vom Einkommen.",
      "Bis zu 1.200 € für Handwerker und bis zu 4.000 € für haushaltsnahe Dienstleistungen pro Jahr.",
      "Voraussetzung: Rechnung und Überweisung aufs Konto — Barzahlungen zählen nicht.",
    ],
    excerpt:
      "Malerarbeiten, Gartenpflege, Reinigungskraft: Viele Kosten rund um Haus und Wohnung senken direkt Ihre Steuer. Wir zeigen, was zählt und worauf Sie achten müssen.",
    image: { src: "/images/specializations/slide-6.jpg", alt: "Familie vor ihrem Haus" },
    body: [
      {
        type: "p",
        text: "Wer Handwerker oder Dienstleister in seinen Haushalt holt, kann einen Teil der Kosten steuerlich geltend machen — und zwar besonders wirksam: Die Steuerermäßigung nach § 35a EStG wird nicht vom Einkommen, sondern direkt von der festgesetzten Einkommensteuer abgezogen.",
      },
      { type: "h2", text: "Was Sie absetzen können" },
      {
        type: "ul",
        items: [
          "Handwerkerleistungen: 20 % der Arbeitskosten, höchstens 1.200 € im Jahr — etwa für Maler, Elektriker, Heizungswartung oder den Schornsteinfeger.",
          "Haushaltsnahe Dienstleistungen: 20 % der Kosten, höchstens 4.000 € im Jahr — etwa für Reinigung, Gartenpflege, Winterdienst oder die Betreuung von Haustieren.",
          "Minijob im Privathaushalt: 20 % der Kosten, höchstens 510 € im Jahr.",
        ],
      },
      { type: "h2", text: "Worauf es ankommt" },
      {
        type: "p",
        text: "Begünstigt sind nur Arbeits-, Fahrt- und Maschinenkosten — Material und Ersatzteile nicht. Lassen Sie diese Anteile deshalb auf der Rechnung getrennt ausweisen. Und: Das Finanzamt erkennt nur Zahlungen an, die per Überweisung auf das Konto des Leistenden gehen.",
      },
      {
        type: "ul",
        items: [
          "Rechnung mit gesondert ausgewiesenen Arbeitskosten aufbewahren",
          "Immer überweisen, nie bar zahlen",
          "Leistung im eigenen Haushalt erbringen lassen (auch Garten und Zufahrt zählen dazu)",
          "Keine Doppelförderung: Was bereits öffentlich gefördert wird, ist hier ausgeschlossen",
        ],
      },
      {
        type: "quote",
        text: "Viele Mieter vergessen es: Auch Hausmeister, Treppenhausreinigung und Gartenpflege aus der Nebenkostenabrechnung zählen.",
      },
      { type: "h2", text: "Auch für Mieter und Wohnungseigentümer" },
      {
        type: "p",
        text: "Die Steuerermäßigung gilt nicht nur für Eigenheimbesitzer. Mieter und Wohnungseigentümer können ihren Anteil an begünstigten Kosten aus der Neben- oder Hausgeldabrechnung ansetzen. Reichen Sie uns die Abrechnung einfach mit Ihren Unterlagen ein — wir prüfen, was sich steuerlich nutzen lässt.",
      },
    ],
  },
  {
    slug: "e-rechnung-pflicht-was-unternehmen-jetzt-tun-sollten",
    title: "E-Rechnung: Was Unternehmen jetzt tun sollten",
    category: "Digitalisierung",
    date: "2026-09-18",
    readingTime: 5,
    summary: [
      "Empfang von E-Rechnungen ist seit 2025 Pflicht — für alle Unternehmen.",
      "Versandpflicht ab 2027 bei mehr als 800.000 € Vorjahresumsatz, ab 2028 für alle.",
      "Eine PDF-Datei ist keine E-Rechnung: gefragt sind XRechnung oder ZUGFeRD.",
    ],
    excerpt:
      "Seit 2025 müssen Unternehmen E-Rechnungen empfangen können, ab 2027 beginnt schrittweise die Pflicht zum Versand. Wir zeigen, wie Sie sich rechtzeitig vorbereiten.",
    image: { src: "/images/services/documents.jpg", alt: "Unterlagen auf einem Schreibtisch" },
    body: [
      {
        type: "p",
        text: "Mit dem Wachstumschancengesetz wurde die elektronische Rechnung im inländischen B2B-Verkehr verpflichtend. Eine PDF-Datei per E-Mail gilt dabei nicht mehr als E-Rechnung — gemeint sind strukturierte Formate wie XRechnung oder ZUGFeRD, die sich maschinell auslesen lassen.",
      },
      { type: "h2", text: "Die Fristen im Überblick" },
      {
        type: "ul",
        items: [
          "Seit 1. Januar 2025: Alle Unternehmen müssen E-Rechnungen empfangen und verarbeiten können.",
          "Ab 1. Januar 2027: Unternehmen mit einem Vorjahresumsatz über 800.000 € müssen E-Rechnungen ausstellen.",
          "Ab 1. Januar 2028: Die Pflicht zur Ausstellung gilt für alle Unternehmen im B2B-Bereich.",
        ],
      },
      { type: "h2", text: "Was Sie jetzt prüfen sollten" },
      {
        type: "p",
        text: "Der Empfang ist oft schneller gelöst als gedacht — entscheidend ist, dass die Rechnungen revisionssicher archiviert und sauber in die Buchhaltung übernommen werden. Für den Versand lohnt sich ein Blick auf Ihr Fakturierungsprogramm: Viele Lösungen beherrschen die Formate bereits oder lassen sich per Update erweitern.",
      },
      {
        type: "ul",
        items: [
          "Kann Ihre Software XRechnung und ZUGFeRD erzeugen und einlesen?",
          "Wer im Unternehmen nimmt Rechnungen an, prüft und gibt sie frei?",
          "Wie werden die Daten an die Buchhaltung übergeben — idealerweise ohne Medienbruch?",
        ],
      },
      { type: "h2", text: "Die Chance dahinter" },
      {
        type: "p",
        text: "Richtig eingeführt spart die E-Rechnung Zeit: Belege landen automatisch in DATEV Unternehmen online, Buchungsvorschläge entstehen ohne Abtippen, und der Monatsabschluss wird schneller. Wir begleiten Sie bei der Umstellung — vom Prozess-Check bis zur Anbindung an Ihre Buchhaltung.",
      },
    ],
  },
  {
    slug: "holding-gmbh-wann-lohnt-sie-sich",
    title: "Holding-GmbH: Wann lohnt sich die Struktur?",
    category: "Gestaltung",
    date: "2026-08-27",
    readingTime: 6,
    summary: [
      "Ausschüttungen an die Holding sind zu 95 % steuerfrei (§ 8b KStG).",
      "Lohnend bei nachhaltigen Gewinnen, die nicht privat benötigt werden.",
      "Die Einbringung bestehender Anteile muss sorgfältig geplant werden.",
    ],
    excerpt:
      "Gewinne fast steuerfrei ansparen, Risiken trennen, die Nachfolge vorbereiten: Eine Holding bietet viel — aber nicht für jedes Unternehmen. Ein Überblick.",
    image: { src: "/images/specializations/slide-2.jpg", alt: "Besprechung zu Unternehmensstrukturen" },
    body: [
      {
        type: "p",
        text: "Bei einer Holdingstruktur hält eine Muttergesellschaft die Anteile an einer oder mehreren operativ tätigen Gesellschaften. Was zunächst nach zusätzlichem Verwaltungsaufwand klingt, kann sich steuerlich und strategisch deutlich auszahlen.",
      },
      { type: "h2", text: "Der steuerliche Kern" },
      {
        type: "p",
        text: "Schüttet die operative GmbH Gewinne an die Holding aus, bleiben diese nach § 8b KStG zu 95 % steuerfrei. Effektiv fallen so nur rund 1,5 % Steuern an — statt der Abgeltungsteuer, die bei einer Ausschüttung an Sie privat entstehen würde. Das Kapital steht in der Holding für Investitionen, Beteiligungen oder Immobilien zur Verfügung.",
      },
      {
        type: "quote",
        text: "Eine Holding ist kein Steuersparmodell von der Stange, sondern ein Werkzeug — sie muss zu Ihren Zielen passen.",
      },
      { type: "h2", text: "Wann sich eine Holding lohnt" },
      {
        type: "ul",
        items: [
          "Ihre GmbH erzielt nachhaltig Gewinne, die Sie nicht privat benötigen.",
          "Sie planen weitere Beteiligungen oder Investitionen.",
          "Haftungsrisiken sollen vom angesparten Vermögen getrennt werden.",
          "Ein späterer Verkauf oder die Übergabe an die nächste Generation steht im Raum.",
        ],
      },
      { type: "h2", text: "Worauf Sie achten sollten" },
      {
        type: "p",
        text: "Die nachträgliche Einbringung bestehender Anteile muss sorgfältig geplant werden, damit keine stillen Reserven aufgedeckt werden. Auch Sperrfristen, Organschaften und die laufenden Kosten gehören in die Rechnung. Wir modellieren mit Ihnen, ab welchem Gewinn sich die Struktur rechnet.",
      },
    ],
  },
  {
    slug: "steuererklaerung-diese-unterlagen-brauchen-wir",
    title: "Steuererklärung: Diese Unterlagen brauchen wir von Ihnen",
    category: "Privatpersonen",
    date: "2026-07-15",
    readingTime: 4,
    summary: [
      "Vollständige Unterlagen beschleunigen die Erklärung und sichern Abzüge.",
      "Handwerkerleistungen zählen nur bei Überweisung, nicht bei Barzahlung.",
      "Belege laufend digital hochladen statt im Frühjahr zu suchen.",
    ],
    excerpt:
      "Je vollständiger die Unterlagen, desto schneller die Erklärung — und desto höher oft die Erstattung. Unsere Checkliste für Ihre Einkommensteuererklärung.",
    image: { src: "/images/services/meeting.jpg", alt: "Beratungsgespräch in der Kanzlei" },
    body: [
      {
        type: "p",
        text: "Viele Abzugsmöglichkeiten gehen verloren, weil Belege fehlen oder gar nicht erst gesammelt werden. Mit der folgenden Übersicht haben Sie alles beisammen — digital über DATEV Unternehmen online oder ganz klassisch im Ordner.",
      },
      { type: "h2", text: "Grundlagen" },
      {
        type: "ul",
        items: [
          "Steuer-ID, Bankverbindung und ggf. Änderungen bei Familienstand oder Adresse",
          "Lohnsteuerbescheinigungen und Bescheinigungen über Lohnersatzleistungen",
          "Steuerbescheid des Vorjahres",
        ],
      },
      { type: "h2", text: "Werbungskosten und Sonderausgaben" },
      {
        type: "ul",
        items: [
          "Fahrten zur Arbeit, Homeoffice-Tage, Arbeitsmittel und Fortbildungen",
          "Beiträge zu Kranken-, Pflege-, Renten- und sonstigen Versicherungen",
          "Spendenquittungen, Kirchensteuer, Kinderbetreuungskosten",
        ],
      },
      { type: "h2", text: "Haushaltsnahe Leistungen und Vermietung" },
      {
        type: "p",
        text: "Rechnungen für Handwerker, Gartenpflege oder Reinigung — wichtig: Der Betrag muss überwiesen worden sein. Wer vermietet, reicht zusätzlich Mieteinnahmen, Nebenkostenabrechnungen, Darlehenszinsen und Erhaltungsaufwendungen ein.",
      },
      { type: "h3", text: "Unser Tipp" },
      {
        type: "p",
        text: "Laden Sie Belege laufend über das Jahr hoch, statt alles im Frühjahr zu suchen. So entsteht kein Stau, und wir können Ihnen schon unterjährig Hinweise zu möglichen Steuervorteilen geben.",
      },
    ],
  },
  {
    slug: "unternehmensnachfolge-frueh-planen",
    title: "Unternehmensnachfolge: Warum Sie früh planen sollten",
    category: "Unternehmen",
    date: "2026-06-04",
    readingTime: 5,
    summary: [
      "Freibeträge (z. B. 400.000 € je Kind) gelten alle zehn Jahre neu.",
      "Verschonungsregeln für Betriebsvermögen setzen Fristen voraus.",
      "Gesellschaftsvertrag und Testament müssen zusammenpassen.",
    ],
    excerpt:
      "Freibeträge, Verschonungsregeln und Fristen: Wer die Übergabe seines Unternehmens rechtzeitig vorbereitet, spart Steuern und sichert den Fortbestand.",
    image: { src: "/images/specializations/slide-4.jpg", alt: "Generationenwechsel im Familienunternehmen" },
    body: [
      {
        type: "p",
        text: "Die Übergabe eines Unternehmens ist mehr als eine steuerliche Frage — aber die Steuer entscheidet oft darüber, ob sie gelingt. Erbschaft- und Schenkungsteuer können erhebliche Liquidität binden, wenn die Nachfolge nicht vorbereitet ist.",
      },
      { type: "h2", text: "Zeit ist der wichtigste Hebel" },
      {
        type: "p",
        text: "Die persönlichen Freibeträge — etwa 400.000 € je Kind und Elternteil — stehen alle zehn Jahre erneut zur Verfügung. Wer früh beginnt, kann Vermögen in mehreren Schritten steuerfrei übertragen.",
      },
      { type: "h2", text: "Betriebsvermögen richtig übertragen" },
      {
        type: "ul",
        items: [
          "Verschonungsregeln für begünstigtes Betriebsvermögen nutzen (Regel- oder Optionsverschonung)",
          "Lohnsummen- und Behaltensfristen im Blick behalten",
          "Verwaltungsvermögen frühzeitig prüfen und ggf. umstrukturieren",
          "Gesellschaftsvertrag und Testament aufeinander abstimmen",
        ],
      },
      {
        type: "quote",
        text: "Die beste Nachfolgeplanung ist die, die schon fertig ist, wenn sie gebraucht wird.",
      },
      { type: "h2", text: "Gemeinsam mit Ihren Beratern" },
      {
        type: "p",
        text: "Wir erarbeiten die steuerliche Gestaltung in enger Abstimmung mit Ihren Rechtsanwälten und Notaren — damit Unternehmen, Familie und Vermögen gleichermaßen abgesichert sind.",
      },
    ],
  },
  {
    slug: "datev-unternehmen-online-belege-digital",
    title: "DATEV Unternehmen online: Belege einfach digital",
    category: "Digitalisierung",
    date: "2026-04-22",
    readingTime: 4,
    summary: [
      "Belege per App, Scanner oder direkt aus dem Bankkonto.",
      "Revisionssichere Archivierung ersetzt den Pendelordner.",
      "Die Umstellung dauert in der Regel nur wenige Wochen.",
    ],
    excerpt:
      "Kein Pendelordner mehr, tagesaktuelle Zahlen und weniger Rückfragen: So funktioniert die digitale Zusammenarbeit mit unserer Kanzlei.",
    image: { src: "/images/specializations/slide-5.jpg", alt: "Digitale Buchhaltung am Laptop" },
    body: [
      {
        type: "p",
        text: "Mit DATEV Unternehmen online tauschen wir Belege, Auswertungen und Dokumente direkt über eine gesicherte Plattform aus. Sie fotografieren oder scannen Ihre Belege, wir buchen — und Sie sehen jederzeit, wo Ihr Unternehmen steht.",
      },
      { type: "h2", text: "Ihre Vorteile" },
      {
        type: "ul",
        items: [
          "Belege per App, Scanner oder automatisch aus dem Bankkonto übernehmen",
          "Revisionssichere Archivierung — der Papierordner entfällt",
          "Tagesaktuelle Auswertungen statt Zahlen vom Vorquartal",
          "Zahlungen direkt aus der Plattform anstoßen",
        ],
      },
      { type: "h2", text: "So gelingt der Umstieg" },
      {
        type: "p",
        text: "Wir richten die Plattform gemeinsam mit Ihnen ein, schulen Ihr Team und passen die Abläufe an Ihren Betrieb an. In der Regel ist die Umstellung innerhalb weniger Wochen abgeschlossen — und spätestens beim nächsten Jahresabschluss spürbar.",
      },
    ],
  },
  {
    slug: "sachbezuege-mitarbeiter-steuerfrei-belohnen",
    title: "Sachbezüge: Mitarbeiter steuerfrei belohnen",
    category: "Unternehmen",
    date: "2026-03-10",
    readingTime: 4,
    summary: [
      "Sachbezüge bis 50 € im Monat bleiben steuer- und abgabenfrei.",
      "Die 50-€-Grenze ist eine Freigrenze — schon 1 Cent darüber kostet alles.",
      "Viele Benefits müssen zusätzlich zum Arbeitslohn gewährt werden.",
    ],
    excerpt:
      "50 € im Monat, Jobticket, Gesundheitsförderung: Mit den richtigen Benefits kommt mehr Netto beim Team an — ohne höhere Lohnkosten.",
    image: { src: "/images/services/park.jpg", alt: "Mitarbeitende in einer Pause im Park" },
    body: [
      {
        type: "p",
        text: "Gehaltserhöhungen kommen nach Steuern und Sozialabgaben oft nur zur Hälfte bei Ihren Mitarbeitenden an. Steuerfreie und pauschal versteuerte Leistungen sind eine attraktive Alternative.",
      },
      { type: "h2", text: "Die wichtigsten Möglichkeiten" },
      {
        type: "ul",
        items: [
          "Sachbezüge bis 50 € monatlich, z. B. als Gutschein- oder Guthabenkarte",
          "Jobticket und Deutschlandticket als steuerfreier Zuschuss",
          "Gesundheitsförderung bis 600 € pro Jahr und Mitarbeitendem",
          "Aufmerksamkeiten zu persönlichen Anlässen bis 60 €",
          "Zuschüsse zur Kinderbetreuung nicht schulpflichtiger Kinder",
        ],
      },
      { type: "h2", text: "Formalien beachten" },
      {
        type: "p",
        text: "Die 50-€-Grenze ist eine Freigrenze: Wird sie auch nur um einen Cent überschritten, ist der gesamte Betrag steuerpflichtig. Viele Leistungen müssen zudem zusätzlich zum ohnehin geschuldeten Arbeitslohn gewährt werden. Wir prüfen Ihre Benefit-Modelle und setzen sie sauber in der Lohnabrechnung um.",
      },
    ],
  },
];

export const articleBySlug = (slug: string) => ARTICLES.find((a) => a.slug === slug);

/** "18. September 2026" */
export const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString("de-DE", { day: "numeric", month: "long", year: "numeric" });
