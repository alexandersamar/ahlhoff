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
  /** numbered list "01. 02. …" (blue numbers, like the table of contents) */
  | { type: "ol"; items: string[] }
  | { type: "quote"; text: string }
  /** light blue box with a short bold title ("Praxistipp", "Gut zu wissen") */
  | { type: "info"; title: string; text: string }
  /** photo next to a list (BeKa article layout), stacked on phones */
  | { type: "media"; image: { src: string; alt: string }; items: string[]; text?: string };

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

const BASE_ARTICLES: Article[] = [
  {
    slug: "handwerker-haushaltshilfe-steuern-sparen",
    title: "Handwerker und Haushaltshilfe: So sparen Sie Steuern",
    category: "Privatpersonen",
    date: "2026-10-08",
    readingTime: 7,
    summary: [
      "20 % der Arbeitskosten werden direkt von der Steuer abgezogen — nicht nur vom Einkommen.",
      "Bis zu 1.200 € für Handwerker und bis zu 4.000 € für haushaltsnahe Dienstleistungen pro Jahr.",
      "Voraussetzung: Rechnung und Überweisung aufs Konto — Barzahlungen zählen nicht.",
    ],
    excerpt:
      "Malerarbeiten, Gartenpflege, Reinigungskraft: Viele Kosten rund um Haus und Wohnung senken direkt Ihre Steuer. Wir zeigen, was zählt und worauf Sie achten müssen.",
    image: { src: "/images/blog/handwerker-haushaltshilfe-steuern-sparen.jpg", alt: "Handwerker streicht eine Wand in einer Wohnung" },
    body: [
      {
        type: "p",
        text: "Wer Handwerker oder Dienstleister in seinen Haushalt holt, kann einen Teil der Kosten steuerlich geltend machen — und zwar besonders wirksam: Die Steuerermäßigung nach § 35a EStG wird nicht vom Einkommen, sondern direkt von der festgesetzten Einkommensteuer abgezogen. 1.000 € begünstigte Kosten bedeuten also 200 € weniger Steuer, unabhängig von Ihrem persönlichen Steuersatz.",
      },
      {
        type: "p",
        text: "Trotzdem verschenken viele Haushalte jedes Jahr Geld, weil Rechnungen fehlen, bar bezahlt wurde oder Positionen aus der Nebenkostenabrechnung übersehen werden. Mit ein paar einfachen Regeln lässt sich das vermeiden.",
      },
      { type: "h2", text: "Was Sie absetzen können" },
      {
        type: "p",
        text: "Das Gesetz unterscheidet drei Bereiche, die jeweils einen eigenen Höchstbetrag haben. Sie können alle drei nebeneinander nutzen — im besten Fall sind so bis zu 5.710 € Steuerermäßigung pro Jahr möglich.",
      },
      {
        type: "ul",
        items: [
          "Handwerkerleistungen: 20 % der Arbeitskosten, höchstens 1.200 € im Jahr — etwa für Maler, Elektriker, Heizungswartung oder den Schornsteinfeger.",
          "Haushaltsnahe Dienstleistungen: 20 % der Kosten, höchstens 4.000 € im Jahr — etwa für Reinigung, Gartenpflege, Winterdienst oder die Betreuung von Haustieren.",
          "Minijob im Privathaushalt: 20 % der Kosten, höchstens 510 € im Jahr.",
        ],
      },
      { type: "h3", text: "Typische Handwerkerleistungen" },
      {
        type: "media",
        image: { src: "/images/blog/handwerker-haushaltshilfe-steuern-sparen-detail.jpg", alt: "Techniker wartet eine Heizungsanlage" },
        items: [
          "Renovierung von Wänden, Decken und Böden",
          "Reparatur und Wartung von Heizung, Sanitär und Elektrik",
          "Austausch von Fenstern und Türen",
          "Dach-, Fassaden- und Pflasterarbeiten",
          "Schornsteinfeger und Dichtheitsprüfungen",
        ],
        text: "Begünstigt sind Arbeiten an einem bestehenden Haushalt. Reine Neubaumaßnahmen — etwa der Bau eines neuen Hauses — fallen nicht darunter.",
      },
      { type: "h2", text: "Worauf es ankommt" },
      {
        type: "p",
        text: "Begünstigt sind nur Arbeits-, Fahrt- und Maschinenkosten — Material und Ersatzteile nicht. Lassen Sie diese Anteile deshalb auf der Rechnung getrennt ausweisen. Und: Das Finanzamt erkennt nur Zahlungen an, die per Überweisung auf das Konto des Leistenden gehen.",
      },
      {
        type: "ol",
        items: [
          "Rechnung anfordern, auf der die Arbeitskosten gesondert ausgewiesen sind.",
          "Immer überweisen, nie bar zahlen — auch nicht bei kleinen Beträgen.",
          "Die Leistung muss im eigenen Haushalt erbracht werden; Garten, Zufahrt und Gehweg zählen dazu.",
          "Keine Doppelförderung: Was als Werbungskosten, Betriebsausgaben oder über ein Förderprogramm abgerechnet wird, ist hier ausgeschlossen.",
          "Rechnungen und Kontoauszüge aufbewahren — das Finanzamt kann sie anfordern.",
        ],
      },
      {
        type: "info",
        title: "Praxistipp",
        text: "Verteilen Sie größere Arbeiten, wenn möglich, auf zwei Kalenderjahre. Maßgeblich ist das Jahr der Zahlung — so können Sie den Höchstbetrag von 1.200 € zweimal nutzen.",
      },
      { type: "h2", text: "Auch für Mieter und Wohnungseigentümer" },
      {
        type: "p",
        text: "Die Steuerermäßigung gilt nicht nur für Eigenheimbesitzer. Mieter und Wohnungseigentümer können ihren Anteil an begünstigten Kosten aus der Neben- oder Hausgeldabrechnung ansetzen — etwa für Hausmeister, Treppenhausreinigung, Gartenpflege oder die Wartung der Heizungsanlage.",
      },
      {
        type: "quote",
        text: "Viele Mieter vergessen es: Auch Hausmeister, Treppenhausreinigung und Gartenpflege aus der Nebenkostenabrechnung zählen.",
      },
      {
        type: "p",
        text: "Weist die Abrechnung die Anteile nicht gesondert aus, hilft eine Bescheinigung des Vermieters oder der Hausverwaltung. Viele Verwaltungen stellen sie inzwischen automatisch aus.",
      },
      { type: "h2", text: "Energetische Sanierung als Alternative" },
      {
        type: "p",
        text: "Wer im selbst genutzten Wohneigentum energetisch saniert — etwa Dämmung, neue Fenster oder eine Heizungsoptimierung —, kann statt § 35a die Förderung nach § 35c EStG wählen: Dort werden 20 % der Kosten über drei Jahre verteilt von der Steuer abgezogen, inklusive Material. Für dieselbe Maßnahme gilt immer nur eine Förderung.",
      },
      {
        type: "p",
        text: "Welche Variante sich mehr lohnt, hängt von der Höhe der Kosten und Ihren übrigen Handwerkerrechnungen ab. Reichen Sie uns Ihre Rechnungen einfach mit den übrigen Unterlagen ein — wir prüfen, was sich steuerlich nutzen lässt.",
      },
    ],
  },
  {
    slug: "e-rechnung-pflicht-was-unternehmen-jetzt-tun-sollten",
    title: "E-Rechnung: Was Unternehmen jetzt tun sollten",
    category: "Digitalisierung",
    date: "2026-09-18",
    readingTime: 7,
    summary: [
      "Empfang von E-Rechnungen ist seit 2025 Pflicht — für alle Unternehmen.",
      "Versandpflicht ab 2027 bei mehr als 800.000 € Vorjahresumsatz, ab 2028 für alle.",
      "Eine PDF-Datei ist keine E-Rechnung: gefragt sind XRechnung oder ZUGFeRD.",
    ],
    excerpt:
      "Seit 2025 müssen Unternehmen E-Rechnungen empfangen können, ab 2027 beginnt schrittweise die Pflicht zum Versand. Wir zeigen, wie Sie sich rechtzeitig vorbereiten.",
    image: { src: "/images/blog/e-rechnung-pflicht-was-unternehmen-jetzt-tun-sollten.jpg", alt: "Laptop und Rechnungsunterlagen auf einem Schreibtisch" },
    body: [
      {
        type: "p",
        text: "Mit dem Wachstumschancengesetz wurde die elektronische Rechnung im inländischen B2B-Verkehr verpflichtend. Eine PDF-Datei per E-Mail gilt dabei nicht mehr als E-Rechnung — gemeint sind strukturierte Formate wie XRechnung oder ZUGFeRD, die sich maschinell auslesen lassen.",
      },
      {
        type: "p",
        text: "Für viele Unternehmen klingt das zunächst nach Aufwand. Tatsächlich ist die Umstellung aber eine gute Gelegenheit, den gesamten Rechnungsprozess zu vereinfachen — vom Eingang bis zur Buchung.",
      },
      { type: "h2", text: "Die Fristen im Überblick" },
      {
        type: "ol",
        items: [
          "Seit 1. Januar 2025: Alle Unternehmen müssen E-Rechnungen empfangen und verarbeiten können.",
          "Bis Ende 2026: Papier- und PDF-Rechnungen dürfen weiterhin versendet werden.",
          "Ab 1. Januar 2027: Unternehmen mit einem Vorjahresumsatz über 800.000 € müssen E-Rechnungen ausstellen.",
          "Ab 1. Januar 2028: Die Pflicht zur Ausstellung gilt für alle Unternehmen im B2B-Bereich.",
        ],
      },
      {
        type: "info",
        title: "Gut zu wissen",
        text: "Ausgenommen sind Kleinbetragsrechnungen bis 250 € und Fahrausweise. Rechnungen an Privatkunden sind von der Pflicht ebenfalls nicht betroffen.",
      },
      { type: "h2", text: "XRechnung oder ZUGFeRD?" },
      {
        type: "p",
        text: "Beide Formate erfüllen die gesetzlichen Anforderungen. Die XRechnung ist eine reine XML-Datei, die vor allem Maschinen lesen. ZUGFeRD kombiniert ein lesbares PDF mit eingebetteten XML-Daten — für viele Mittelständler der angenehmere Einstieg, weil Empfänger die Rechnung weiterhin wie gewohnt ansehen können.",
      },
      { type: "h3", text: "Was eine gültige E-Rechnung ausmacht" },
      {
        type: "media",
        image: { src: "/images/blog/e-rechnung-pflicht-was-unternehmen-jetzt-tun-sollten-detail.jpg", alt: "Mitarbeiter überträgt Rechnungsdaten in den Computer" },
        items: [
          "Strukturiertes Format nach der europäischen Norm EN 16931",
          "Alle Pflichtangaben einer Rechnung nach § 14 UStG",
          "Unveränderte, maschinenlesbare Archivierung",
          "Elektronische Übermittlung, z. B. per E-Mail oder Portal",
        ],
        text: "Ein eingescanntes Papier oder ein PDF ohne XML-Daten erfüllt diese Anforderungen nicht.",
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
          "An welche E-Mail-Adresse sollen Lieferanten E-Rechnungen schicken?",
          "Wie werden die Daten an die Buchhaltung übergeben — idealerweise ohne Medienbruch?",
        ],
      },
      {
        type: "quote",
        text: "Die E-Rechnung ist keine reine IT-Frage — sie verändert, wer im Unternehmen wann welche Rechnung in die Hand nimmt.",
      },
      { type: "h2", text: "Archivierung nicht vergessen" },
      {
        type: "p",
        text: "Maßgeblich für das Finanzamt ist der strukturierte Datensatz, nicht eine Druckansicht. E-Rechnungen müssen deshalb im Originalformat unveränderbar aufbewahrt werden — für Buchungsbelege gilt eine Frist von acht Jahren. Ein Ausdruck oder ein abgespeichertes PDF reicht nicht.",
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
    readingTime: 8,
    summary: [
      "Gewinnausschüttungen an die Holding sind zu 95 % steuerfrei.",
      "Gewinne lassen sich so für neue Investitionen nahezu unversteuert nutzen.",
      "Die Struktur kostet laufend Geld — sie lohnt sich erst ab einer gewissen Größe.",
    ],
    excerpt:
      "Gewinne fast steuerfrei ansparen, Risiken trennen, die Nachfolge vorbereiten: Eine Holding bietet viel — aber nicht für jedes Unternehmen. Ein Überblick.",
    image: { src: "/images/blog/holding-gmbh-wann-lohnt-sie-sich.jpg", alt: "Besprechung von Gesellschaftern im Büro" },
    body: [
      {
        type: "p",
        text: "Bei einer Holding-Struktur hält nicht der Unternehmer selbst die Anteile an seiner operativen GmbH, sondern eine zwischengeschaltete Gesellschaft — die Holding. Was zunächst nach zusätzlicher Bürokratie klingt, kann erhebliche steuerliche Vorteile bringen.",
      },
      {
        type: "p",
        text: "Ob sich der Aufwand lohnt, hängt jedoch von der Höhe der Gewinne, den Plänen für die nächsten Jahre und der persönlichen Situation ab. Hier sind die wichtigsten Punkte.",
      },
      { type: "h2", text: "Der steuerliche Kern" },
      {
        type: "p",
        text: "Schüttet die operative GmbH Gewinne an eine Holding-GmbH aus, sind diese nach § 8b KStG zu 95 % steuerfrei. Effektiv fallen nur rund 1,5 % Steuern an — statt über 25 % Kapitalertragsteuer, wenn der Gesellschafter das Geld privat erhält.",
      },
      {
        type: "info",
        title: "Rechenbeispiel",
        text: "100.000 € Gewinnausschüttung: Privat bleiben nach Abgeltungsteuer und Solidaritätszuschlag gut 73.000 €. In der Holding stehen nach rund 1.500 € Steuern über 98.000 € für neue Investitionen zur Verfügung.",
      },
      {
        type: "p",
        text: "Für die Gewerbesteuer gilt das Schachtelprivileg: Hält die Holding mindestens 15 % der Anteile seit Beginn des Jahres, bleiben die Ausschüttungen auch hier weitgehend steuerfrei.",
      },
      { type: "h2", text: "Wann sich eine Holding lohnt" },
      {
        type: "media",
        image: { src: "/images/blog/holding-gmbh-wann-lohnt-sie-sich-detail.jpg", alt: "Handschlag nach einer Vertragsbesprechung" },
        items: [
          "Die GmbH erzielt regelmäßig Gewinne, die nicht privat benötigt werden",
          "Ein späterer Verkauf der operativen GmbH ist denkbar",
          "Weitere Beteiligungen oder Immobilien sollen aufgebaut werden",
          "Haftungsrisiken sollen vom angesparten Vermögen getrennt werden",
          "Die Unternehmensnachfolge soll vorbereitet werden",
        ],
      },
      {
        type: "p",
        text: "Auch beim Verkauf zeigt sich der Vorteil: Veräußert die Holding ihre Beteiligung, ist der Gewinn ebenfalls zu 95 % steuerfrei. Der Erlös kann vollständig in ein neues Projekt fließen.",
      },
      { type: "h2", text: "Worauf Sie achten sollten" },
      {
        type: "p",
        text: "Eine Holding bedeutet zusätzliche Kosten: Gründung, Notar, Handelsregister, eigene Buchhaltung und ein zweiter Jahresabschluss. Außerdem sollte die Struktur rechtzeitig vor einem geplanten Verkauf stehen — bei der Einbringung bestehender Anteile läuft eine Sperrfrist von sieben Jahren.",
      },
      {
        type: "ol",
        items: [
          "Gewinnerwartung realistisch einschätzen — lohnt sich der laufende Aufwand?",
          "Private Liquidität planen: Was in der Holding liegt, steht privat nicht sofort zur Verfügung.",
          "Den richtigen Zeitpunkt wählen, möglichst lange vor einem Verkauf.",
          "Gesellschaftsverträge und Geschäftsführung beider Gesellschaften abstimmen.",
        ],
      },
      {
        type: "quote",
        text: "Eine Holding ist kein Steuersparmodell von der Stange, sondern eine Struktur für die nächsten zehn Jahre.",
      },
      { type: "h2", text: "Unser Vorgehen" },
      {
        type: "p",
        text: "Wir rechnen Ihre Situation konkret durch: aktuelle Gewinne, geplante Investitionen, private Entnahmen und mögliche Exit-Szenarien. Erst wenn die Zahlen eindeutig sind, empfehlen wir die Gründung — und setzen sie gemeinsam mit Notar und Rechtsanwalt um.",
      },
    ],
  },
  {
    slug: "steuererklaerung-diese-unterlagen-brauchen-wir",
    title: "Steuererklärung: Diese Unterlagen brauchen wir von Ihnen",
    category: "Privatpersonen",
    date: "2026-07-15",
    readingTime: 6,
    summary: [
      "Vollständige Unterlagen beschleunigen die Erklärung und die Erstattung.",
      "Mit Steuerberater gelten deutlich längere Abgabefristen.",
      "Belege digital einreichen spart Wege — und nichts geht verloren.",
    ],
    excerpt:
      "Je vollständiger die Unterlagen, desto schneller die Erklärung — und desto höher oft die Erstattung. Unsere Checkliste für Ihre Einkommensteuererklärung.",
    image: { src: "/images/blog/steuererklaerung-diese-unterlagen-brauchen-wir.jpg", alt: "Zwei Personen sichten Unterlagen für die Steuererklärung" },
    body: [
      {
        type: "p",
        text: "Eine gute Steuererklärung beginnt nicht beim Ausfüllen der Formulare, sondern bei der Vorbereitung. Wer seine Unterlagen über das Jahr sammelt und vollständig einreicht, spart sich Rückfragen — und verschenkt keine Abzüge.",
      },
      {
        type: "p",
        text: "Viele Daten, etwa die Lohnsteuerbescheinigung oder Beiträge zur Kranken- und Rentenversicherung, liegen dem Finanzamt bereits elektronisch vor. Wir rufen sie für Sie ab. Alles, was darüber hinausgeht, brauchen wir von Ihnen.",
      },
      { type: "h2", text: "Die Grundlagen" },
      {
        type: "ul",
        items: [
          "Steuer-ID, Bankverbindung und Änderungen in der persönlichen Situation (Heirat, Kinder, Umzug)",
          "Letzter Steuerbescheid",
          "Lohnsteuerbescheinigung(en) und Bescheinigungen über Lohnersatzleistungen wie Eltern- oder Krankengeld",
          "Rentenbescheide und Bescheinigungen über Kapitalerträge",
        ],
      },
      { type: "h2", text: "Werbungskosten und Ausgaben" },
      {
        type: "p",
        text: "Hier liegt meist das größte Potenzial. Der Arbeitnehmer-Pauschbetrag von 1.230 € wird automatisch berücksichtigt — alles darüber senkt Ihre Steuer zusätzlich.",
      },
      {
        type: "media",
        image: { src: "/images/blog/steuererklaerung-diese-unterlagen-brauchen-wir-detail.jpg", alt: "Hände mit Taschenrechner und Belegen am Schreibtisch" },
        items: [
          "Fahrten zur Arbeit (Arbeitstage und Entfernung)",
          "Homeoffice-Tage — bis zu 1.260 € im Jahr",
          "Arbeitsmittel, Fortbildungen und Fachliteratur",
          "Bewerbungs- und Umzugskosten",
          "Kontoführung und Gewerkschaftsbeiträge",
        ],
      },
      {
        type: "info",
        title: "Praxistipp",
        text: "Legen Sie sich zu Jahresbeginn einen Ordner — analog oder digital — für Ihre Steuerbelege an. Wer Quittungen sofort ablegt, muss im Frühjahr nicht suchen.",
      },
      { type: "h2", text: "Sonderausgaben und außergewöhnliche Belastungen" },
      {
        type: "ol",
        items: [
          "Spendenbescheinigungen und Mitgliedsbeiträge an gemeinnützige Organisationen",
          "Kinderbetreuungskosten und Schulgeld",
          "Krankheitskosten, Zuzahlungen und Pflegekosten",
          "Rechnungen für Handwerker und haushaltsnahe Dienstleistungen",
          "Beiträge zu privaten Versicherungen und zur Altersvorsorge",
        ],
      },
      {
        type: "quote",
        text: "Lieber einen Beleg zu viel einreichen als einen zu wenig — was nicht zählt, sortieren wir aus.",
      },
      { type: "h2", text: "Fristen und Ablauf" },
      {
        type: "p",
        text: "Wer seine Erklärung selbst erstellt und dazu verpflichtet ist, muss sie bis zum 31. Juli des Folgejahres abgeben. Mit Steuerberater gelten deutlich längere Fristen. Trotzdem lohnt sich eine frühe Abgabe: Erstattungen kommen schneller, und Nachzahlungen lassen sich besser planen.",
      },
      {
        type: "p",
        text: "Sie können uns Ihre Unterlagen persönlich vorbeibringen oder digital über DATEV hochladen. Nach der Prüfung erhalten Sie die Erklärung zur Freigabe — und wir kontrollieren später auch den Steuerbescheid.",
      },
    ],
  },
  {
    slug: "unternehmensnachfolge-frueh-planen",
    title: "Unternehmensnachfolge: Warum Sie früh planen sollten",
    category: "Unternehmen",
    date: "2026-06-04",
    readingTime: 8,
    summary: [
      "Freibeträge (z. B. 400.000 € je Kind) gelten alle zehn Jahre neu.",
      "Verschonungsregeln für Betriebsvermögen setzen Fristen voraus.",
      "Gesellschaftsvertrag und Testament müssen zusammenpassen.",
    ],
    excerpt:
      "Freibeträge, Verschonungsregeln und Fristen: Wer die Übergabe seines Unternehmens rechtzeitig vorbereitet, spart Steuern und sichert den Fortbestand.",
    image: { src: "/images/blog/unternehmensnachfolge-frueh-planen.jpg", alt: "Vater und Sohn besprechen die Übergabe des Betriebs" },
    body: [
      {
        type: "p",
        text: "Die Übergabe eines Unternehmens ist mehr als eine steuerliche Frage — aber die Steuer entscheidet oft darüber, ob sie gelingt. Erbschaft- und Schenkungsteuer können erhebliche Liquidität binden, wenn die Nachfolge nicht vorbereitet ist.",
      },
      {
        type: "p",
        text: "Gleichzeitig gibt es kaum einen Bereich, in dem frühzeitige Planung so viel bewirkt. Wer zehn Jahre im Voraus beginnt, hat deutlich mehr Möglichkeiten als jemand, der kurzfristig handeln muss.",
      },
      { type: "h2", text: "Zeit ist der wichtigste Hebel" },
      {
        type: "p",
        text: "Die persönlichen Freibeträge stehen alle zehn Jahre erneut zur Verfügung. Wer früh beginnt, kann Vermögen in mehreren Schritten steuerfrei übertragen.",
      },
      {
        type: "ul",
        items: [
          "Ehegatten und eingetragene Lebenspartner: 500.000 €",
          "Kinder: 400.000 € je Elternteil",
          "Enkel: 200.000 €",
          "Geschwister, Nichten, Neffen und Dritte: 20.000 €",
        ],
      },
      {
        type: "info",
        title: "Rechenbeispiel",
        text: "Zwei Elternteile mit zwei Kindern können innerhalb von zehn Jahren 1,6 Mio. € steuerfrei übertragen — nach Ablauf der Frist noch einmal denselben Betrag.",
      },
      { type: "h2", text: "Betriebsvermögen richtig übertragen" },
      {
        type: "p",
        text: "Für begünstigtes Betriebsvermögen sieht das Gesetz weitreichende Verschonungen vor. Sie sind jedoch an Bedingungen geknüpft, die über Jahre eingehalten werden müssen.",
      },
      {
        type: "ol",
        items: [
          "Regelverschonung: 85 % steuerfrei, wenn das Unternehmen fünf Jahre fortgeführt und die Lohnsumme gehalten wird.",
          "Optionsverschonung: 100 % steuerfrei bei sieben Jahren Behaltensfrist und strengerer Lohnsummenregel.",
          "Das Verwaltungsvermögen — etwa vermietete Immobilien oder Wertpapiere — ist grundsätzlich nicht begünstigt.",
          "Gesellschaftsvertrag und Testament müssen aufeinander abgestimmt sein.",
        ],
      },
      { type: "h2", text: "Den Nachfolger vorbereiten" },
      {
        type: "media",
        image: { src: "/images/blog/unternehmensnachfolge-frueh-planen-detail.jpg", alt: "Handschlag zwischen erfahrenem und jungem Unternehmer" },
        items: [
          "Nachfolger frühzeitig in Entscheidungen einbinden",
          "Verantwortung schrittweise übergeben",
          "Rolle des Seniors nach der Übergabe klären",
          "Mitarbeiter, Kunden und Banken rechtzeitig informieren",
        ],
        text: "Eine gelungene Nachfolge braucht Zeit — steuerlich wie menschlich.",
      },
      {
        type: "quote",
        text: "Die beste Nachfolgeplanung ist die, die schon fertig ist, wenn sie gebraucht wird.",
      },
      { type: "h2", text: "Gemeinsam mit Ihren Beratern" },
      {
        type: "p",
        text: "Wir erarbeiten die steuerliche Gestaltung in enger Abstimmung mit Ihren Rechtsanwälten und Notaren — damit Unternehmen, Familie und Vermögen gleichermaßen abgesichert sind. Als Familienunternehmen in zweiter Generation kennen wir die Fragen einer Übergabe auch aus eigener Erfahrung.",
      },
    ],
  },
  {
    slug: "datev-unternehmen-online-belege-digital",
    title: "DATEV Unternehmen online: Belege einfach digital",
    category: "Digitalisierung",
    date: "2026-04-22",
    readingTime: 6,
    summary: [
      "Belege per App fotografieren oder per Upload einreichen — statt Pendelordner.",
      "Bankdaten fließen automatisch in die Buchhaltung ein.",
      "Aktuelle Zahlen jederzeit online abrufbar.",
    ],
    excerpt:
      "Kein Pendelordner mehr, tagesaktuelle Zahlen und weniger Rückfragen: So funktioniert die digitale Zusammenarbeit mit unserer Kanzlei.",
    image: { src: "/images/blog/datev-unternehmen-online-belege-digital.jpg", alt: "Frau fotografiert einen Beleg mit dem Smartphone" },
    body: [
      {
        type: "p",
        text: "Der klassische Pendelordner hat ausgedient. Mit DATEV Unternehmen online stellen Sie Ihre Belege digital bereit — wir buchen sie direkt, ohne dass Papier hin- und hergetragen werden muss. Sie behalten jederzeit den Überblick über Ihre Zahlen.",
      },
      {
        type: "p",
        text: "Die Umstellung ist einfacher, als viele denken. In den meisten Fällen ist sie innerhalb weniger Wochen abgeschlossen — und schon der nächste Monatsabschluss läuft spürbar schneller.",
      },
      { type: "h2", text: "So funktioniert es" },
      {
        type: "ol",
        items: [
          "Belege mit der App DATEV Upload mobil fotografieren oder als Datei hochladen.",
          "Kontoumsätze werden automatisch von Ihrer Bank übernommen.",
          "Wir ordnen Belege und Zahlungen zu und buchen sie.",
          "Sie sehen Auswertungen, offene Posten und Belege jederzeit online.",
        ],
      },
      {
        type: "info",
        title: "Gut zu wissen",
        text: "Digitalisierte Belege sind beim Finanzamt anerkannt, wenn sie nach den GoBD erfasst werden. Die Papierbelege dürfen danach in der Regel vernichtet werden — wir klären mit Ihnen die Ausnahmen.",
      },
      { type: "h2", text: "Ihre Vorteile" },
      {
        type: "media",
        image: { src: "/images/blog/datev-unternehmen-online-belege-digital-detail.jpg", alt: "Handwerker arbeitet am Laptop in seiner Werkstatt" },
        items: [
          "Kein Sammeln, Kopieren und Abgeben von Ordnern",
          "Tagesaktuelle Zahlen statt Monate alter Auswertungen",
          "Weniger Rückfragen, weil Belege direkt an der Buchung hängen",
          "Zahlungen direkt aus dem System anweisen",
          "Revisionssichere Archivierung inklusive",
        ],
      },
      {
        type: "quote",
        text: "Digitale Buchhaltung heißt nicht mehr Arbeit für Sie — sondern weniger Wege und schnellere Antworten.",
      },
      { type: "h2", text: "Was Sie für den Start brauchen" },
      {
        type: "ul",
        items: [
          "Einen Internetzugang und ein Smartphone für die Beleg-App",
          "Die Freigabe für den Abruf Ihrer Kontoumsätze",
          "Einen festen Ablauf, wer im Unternehmen Belege hochlädt",
        ],
      },
      { type: "h2", text: "Wir richten alles ein" },
      {
        type: "p",
        text: "Wir übernehmen die Einrichtung, schulen Sie und Ihr Team und begleiten Sie in den ersten Monaten. Die meisten Mandanten möchten danach nicht mehr zurück.",
      },
    ],
  },
  {
    slug: "sachbezuege-mitarbeiter-steuerfrei-belohnen",
    title: "Sachbezüge: Mitarbeiter steuerfrei belohnen",
    category: "Unternehmen",
    date: "2026-03-10",
    readingTime: 7,
    summary: [
      "Bis zu 50 € im Monat als Sachbezug — steuer- und sozialversicherungsfrei.",
      "Jobticket, Gesundheitsförderung und Kinderbetreuung bieten weitere Spielräume.",
      "Die 50-€-Grenze ist eine Freigrenze: Ein Cent zu viel, und alles ist steuerpflichtig.",
    ],
    excerpt:
      "50 € im Monat, Jobticket, Gesundheitsförderung: Mit den richtigen Benefits kommt mehr Netto beim Team an — ohne höhere Lohnkosten.",
    image: { src: "/images/blog/sachbezuege-mitarbeiter-steuerfrei-belohnen.jpg", alt: "Zufriedene Kolleginnen und Kollegen im Büro" },
    body: [
      {
        type: "p",
        text: "Eine Gehaltserhöhung kommt bei Mitarbeitenden oft nur zur Hälfte an — Steuern und Sozialabgaben nehmen den Rest. Mit steuerfreien Sachbezügen und Zuschüssen lässt sich das ändern: Jeder Euro kommt vollständig an, und der Arbeitgeber spart sich die Lohnnebenkosten.",
      },
      {
        type: "p",
        text: "Gerade im Wettbewerb um Fachkräfte werden solche Benefits immer wichtiger. Sie zeigen Wertschätzung, binden Mitarbeitende und lassen sich gut kombinieren.",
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
      {
        type: "info",
        title: "Rechenbeispiel",
        text: "50 € Sachbezug im Monat ergeben 600 € netto im Jahr. Um denselben Betrag als Gehaltserhöhung auszuzahlen, müsste ein Arbeitgeber je nach Steuerklasse oft mehr als das Doppelte aufwenden.",
      },
      { type: "h2", text: "Gutscheine und Guthabenkarten" },
      {
        type: "media",
        image: { src: "/images/blog/sachbezuege-mitarbeiter-steuerfrei-belohnen-detail.jpg", alt: "Mitarbeiter fährt mit dem Fahrrad zur Arbeit" },
        items: [
          "Nur für Waren oder Dienstleistungen, nicht für Bargeld",
          "Begrenzt auf bestimmte Händler, eine Region oder Produktgruppen",
          "Zusätzlich zum ohnehin geschuldeten Arbeitslohn",
          "Keine nachträgliche Umwandlung in Geld",
        ],
        text: "Regionale City-Cards oder Karten für bestimmte Händlerverbünde erfüllen diese Voraussetzungen in der Regel.",
      },
      { type: "h2", text: "Weitere Benefits" },
      {
        type: "ol",
        items: [
          "Betriebsveranstaltungen: zweimal im Jahr bis 110 € pro Person steuerfrei.",
          "Kinderbetreuung: Zuschüsse für Kita und Tagesmutter sind in voller Höhe steuerfrei.",
          "Dienstfahrrad: Die Überlassung zusätzlich zum Arbeitslohn ist steuerfrei.",
          "Erholungsbeihilfe: bis zu 156 € pro Jahr pauschal versteuert.",
        ],
      },
      {
        type: "quote",
        text: "Gute Benefits kosten nicht mehr — sie sind nur klüger verteilt.",
      },
      { type: "h2", text: "Formalien beachten" },
      {
        type: "p",
        text: "Die 50-€-Grenze ist eine Freigrenze: Wird sie auch nur um einen Cent überschritten, ist der gesamte Betrag steuerpflichtig. Viele Leistungen müssen zudem zusätzlich zum ohnehin geschuldeten Arbeitslohn gewährt werden. Wir prüfen Ihre Benefit-Modelle und setzen sie sauber in der Lohnabrechnung um.",
      },
    ],
  },
];

/** Older placeholder articles (second archive page). */
const MORE_ARTICLES: Article[] = [
  {
    slug: "grundsteuer-bescheid-pruefen",
    title: "Grundsteuer: So prüfen Sie Ihren Bescheid",
    category: "Privatpersonen",
    date: "2026-02-17",
    readingTime: 6,
    summary: [
      "Seit 2025 gilt die neue Grundsteuer — in Berlin nach dem Bundesmodell.",
      "Fehler entstehen meist im Grundsteuerwertbescheid, nicht beim Bescheid der Gemeinde.",
      "Einspruch ist nur innerhalb eines Monats nach Bekanntgabe möglich.",
    ],
    excerpt:
      "Die neuen Grundsteuerbescheide sind da — und nicht jeder stimmt. Wir zeigen, welche Angaben Sie prüfen sollten und wann sich ein Einspruch lohnt.",
    image: { src: "/images/blog/grundsteuer-bescheid-pruefen.jpg", alt: "Straße mit Wohnhäusern im Abendlicht" },
    body: [
      {
        type: "p",
        text: "Mit der Grundsteuerreform wurden alle rund 36 Millionen Grundstücke in Deutschland neu bewertet. Seit dem 1. Januar 2025 wird die Steuer auf dieser Grundlage erhoben. Viele Eigentümer zahlen seitdem deutlich mehr — manchmal zu Recht, manchmal wegen eines Fehlers in der Erklärung oder im Bescheid.",
      },
      { type: "h2", text: "Drei Bescheide, eine Steuer" },
      {
        type: "p",
        text: "Die Grundsteuer entsteht in drei Stufen. Wer Einspruch einlegen möchte, muss wissen, gegen welchen Bescheid er sich richtet — denn spätere Bescheide bauen auf den früheren auf.",
      },
      {
        type: "ol",
        items: [
          "Grundsteuerwertbescheid des Finanzamts: legt den Wert des Grundstücks fest.",
          "Grundsteuermessbescheid des Finanzamts: multipliziert den Wert mit der Steuermesszahl.",
          "Grundsteuerbescheid der Gemeinde: wendet den Hebesatz an und setzt die Zahlung fest.",
        ],
      },
      {
        type: "info",
        title: "Gut zu wissen",
        text: "Ein Fehler in der Grundstücksfläche oder im Bodenrichtwert lässt sich nur über den Grundsteuerwertbescheid korrigieren. Ein Einspruch gegen den Bescheid der Gemeinde hilft in diesem Fall nicht.",
      },
      { type: "h2", text: "Diese Angaben sollten Sie prüfen" },
      {
        type: "media",
        image: { src: "/images/blog/grundsteuer-bescheid-pruefen-detail.jpg", alt: "Ausfüllen eines Dokuments mit Hausmodell" },
        items: [
          "Grundstücksfläche laut Grundbuch oder Kataster",
          "Wohnfläche und Anzahl der Garagen",
          "Baujahr und Gebäudeart",
          "Bodenrichtwert zum 1. Januar 2022",
        ],
        text: "Schon kleine Abweichungen bei der Fläche wirken sich über Jahre auf die Steuer aus.",
      },
      { type: "h2", text: "Einspruch: Fristen und Form" },
      {
        type: "p",
        text: "Der Einspruch muss innerhalb eines Monats nach Bekanntgabe schriftlich oder elektronisch beim Finanzamt eingehen. Eine Begründung kann nachgereicht werden. Wichtig: Der Einspruch schiebt die Zahlung nicht auf — dafür ist ein gesonderter Antrag auf Aussetzung der Vollziehung nötig.",
      },
      {
        type: "quote",
        text: "Die meisten Fehler sehen wir nicht in der Berechnung, sondern bei den Flächenangaben aus der eigenen Erklärung.",
      },
      { type: "h2", text: "Wann sich ein Gutachten lohnt" },
      {
        type: "p",
        text: "Liegt der tatsächliche Wert Ihres Grundstücks deutlich unter dem festgestellten Grundsteuerwert, können Sie einen niedrigeren Wert nachweisen — in der Regel mit einem Sachverständigengutachten. Ob sich das rechnet, hängt vom Unterschied und von der Höhe der Steuer ab. Wir prüfen Ihre Bescheide und sagen Ihnen ehrlich, ob ein Einspruch Aussicht auf Erfolg hat.",
      },
    ],
  },
  {
    slug: "freiberufler-gmbh-oder-einzelpraxis",
    title: "Freiberufler: GmbH oder Einzelpraxis?",
    category: "Gestaltung",
    date: "2026-01-28",
    readingTime: 7,
    summary: [
      "Freiberufler zahlen keine Gewerbesteuer — eine GmbH dagegen immer.",
      "Die GmbH lohnt sich vor allem, wenn Gewinne im Unternehmen bleiben.",
      "Für viele Kammerberufe gelten eigene Regeln für die Rechtsform.",
    ],
    excerpt:
      "Ärzte, Architekten, Berater: Ab welchem Gewinn rechnet sich eine GmbH für Freiberufler — und was spricht trotzdem für die Einzelpraxis?",
    image: { src: "/images/blog/freiberufler-gmbh-oder-einzelpraxis.jpg", alt: "Architekt arbeitet an Plänen in seinem Büro" },
    body: [
      {
        type: "p",
        text: "Als Freiberufler genießen Sie einen Vorteil, den viele unterschätzen: Ihre Einkünfte unterliegen nicht der Gewerbesteuer. Gründen Sie eine GmbH, ändert sich das — eine Kapitalgesellschaft ist kraft Rechtsform gewerbesteuerpflichtig. Trotzdem kann sich der Schritt lohnen.",
      },
      { type: "h2", text: "So unterscheidet sich die Besteuerung" },
      {
        type: "p",
        text: "In der Einzelpraxis zahlen Sie Einkommensteuer auf den gesamten Gewinn, ab etwa 68.000 € zu versteuerndem Einkommen mit dem Spitzensatz von 42 %. In der GmbH fallen Körperschaftsteuer, Solidaritätszuschlag und Gewerbesteuer an — in Berlin zusammen rund 30 %. Erst wenn Sie Gewinne ausschütten, kommt die Abgeltungsteuer hinzu.",
      },
      {
        type: "info",
        title: "Praxistipp",
        text: "Entscheidend ist, wie viel Sie zum Leben entnehmen. Bleibt ein großer Teil des Gewinns im Unternehmen, wirkt der niedrigere Steuersatz der GmbH wie ein zinsloser Kredit vom Finanzamt.",
      },
      { type: "h2", text: "Was für die GmbH spricht" },
      {
        type: "ul",
        items: [
          "Haftung grundsätzlich auf das Gesellschaftsvermögen beschränkt",
          "Niedrigere Steuerbelastung auf einbehaltene Gewinne",
          "Geschäftsführergehalt und Pensionszusage als Gestaltungsmittel",
          "Einfachere Aufnahme von Partnern und spätere Nachfolge",
        ],
      },
      { type: "h2", text: "Was dagegen spricht" },
      {
        type: "ul",
        items: [
          "Gewerbesteuer und höhere laufende Kosten für Buchhaltung und Jahresabschluss",
          "Bilanzierungs- und Offenlegungspflicht",
          "Strenge Trennung zwischen privatem und betrieblichem Vermögen",
          "Für manche Berufe Zulassungs- oder Kammerauflagen",
        ],
      },
      {
        type: "media",
        image: { src: "/images/blog/freiberufler-gmbh-oder-einzelpraxis-detail.jpg", alt: "Arzt im Gespräch mit einem Patienten" },
        items: [
          "Wie hoch ist Ihr Gewinn heute — und in fünf Jahren?",
          "Wie viel entnehmen Sie jährlich für private Zwecke?",
          "Planen Sie Investitionen oder Partner?",
          "Welche Vorgaben macht Ihre Kammer?",
        ],
        text: "Diese vier Fragen klären wir im ersten Gespräch.",
      },
      {
        type: "quote",
        text: "Die Rechtsform ist keine Entscheidung für immer — aber ein Wechsel kostet Zeit und Geld. Deshalb rechnen wir vorher beide Wege durch.",
      },
      { type: "h2", text: "Unser Fazit" },
      {
        type: "p",
        text: "Eine pauschale Gewinngrenze gibt es nicht. Wer viel entnimmt, fährt mit der Einzelpraxis oft besser; wer thesauriert und investiert, profitiert von der GmbH. Wir vergleichen beide Varianten mit Ihren Zahlen — inklusive der Kosten für den Wechsel.",
      },
    ],
  },
  {
    slug: "gobd-ordnung-digitale-buchhaltung",
    title: "GoBD: Ordnung in der digitalen Buchhaltung",
    category: "Digitalisierung",
    date: "2026-01-13",
    readingTime: 6,
    summary: [
      "Die GoBD regeln, wie Bücher und Belege digital geführt und aufbewahrt werden.",
      "Buchungsbelege müssen acht Jahre, Bücher und Abschlüsse zehn Jahre aufbewahrt werden.",
      "Eine Verfahrensdokumentation ist Pflicht — auch für kleine Unternehmen.",
    ],
    excerpt:
      "Unveränderbar, nachvollziehbar, vollständig: Was die GoBD von Ihrer Buchhaltung verlangen und wie Sie bei der nächsten Betriebsprüfung gelassen bleiben.",
    image: { src: "/images/blog/gobd-ordnung-digitale-buchhaltung.jpg", alt: "Mann sucht Unterlagen in einem Archiv" },
    body: [
      {
        type: "p",
        text: "Die Grundsätze zur ordnungsmäßigen Führung und Aufbewahrung von Büchern, Aufzeichnungen und Unterlagen in elektronischer Form — kurz GoBD — gelten für jedes Unternehmen, das Buchhaltung oder Belege digital verarbeitet. Also für fast alle.",
      },
      { type: "h2", text: "Die wichtigsten Grundsätze" },
      {
        type: "ol",
        items: [
          "Nachvollziehbarkeit: Jeder Geschäftsvorfall lässt sich vom Beleg bis zur Bilanz verfolgen.",
          "Vollständigkeit: Alle Vorgänge werden lückenlos erfasst.",
          "Zeitgerechte Erfassung: Buchungen erfolgen zeitnah, Kasseneinnahmen täglich.",
          "Unveränderbarkeit: Änderungen bleiben erkennbar, das Original bleibt erhalten.",
        ],
      },
      {
        type: "info",
        title: "Gut zu wissen",
        text: "Seit 2025 beträgt die Aufbewahrungsfrist für Buchungsbelege acht statt zehn Jahre. Für Bücher, Inventare und Jahresabschlüsse bleibt es bei zehn Jahren.",
      },
      { type: "h2", text: "Die Verfahrensdokumentation" },
      {
        type: "p",
        text: "Sie beschreibt, wie in Ihrem Unternehmen Belege eingehen, geprüft, erfasst und archiviert werden — und wer dafür zuständig ist. Fehlt sie, kann die Betriebsprüfung die Ordnungsmäßigkeit der Buchführung anzweifeln und Umsätze schätzen.",
      },
      {
        type: "media",
        image: { src: "/images/blog/gobd-ordnung-digitale-buchhaltung-detail.jpg", alt: "Mitarbeiterin scannt Dokumente im Büro" },
        items: [
          "Wie kommen Belege ins Unternehmen?",
          "Wer prüft und gibt sie frei?",
          "Wie werden Papierbelege digitalisiert?",
          "Wo und wie lange werden die Daten gespeichert?",
        ],
      },
      { type: "h2", text: "Ersetzendes Scannen" },
      {
        type: "p",
        text: "Papierbelege dürfen nach dem Scannen vernichtet werden, wenn das Verfahren dokumentiert ist und das digitale Abbild dem Original entspricht. Mit DATEV Unternehmen online erfüllen Sie diese Anforderungen weitgehend automatisch.",
      },
      {
        type: "quote",
        text: "Eine gute Verfahrensdokumentation ist kein Aktenordner für das Finanzamt, sondern eine Anleitung für Ihr eigenes Team.",
      },
      { type: "h2", text: "Wir unterstützen Sie" },
      {
        type: "p",
        text: "Wir erstellen mit Ihnen eine Verfahrensdokumentation, die zu Ihren Abläufen passt, und richten die digitale Belegverarbeitung so ein, dass sie GoBD-konform läuft.",
      },
    ],
  },
  {
    slug: "erbschaft-schenkung-freibetraege-nutzen",
    title: "Erbschaft und Schenkung: Freibeträge klug nutzen",
    category: "Privatpersonen",
    date: "2025-12-09",
    readingTime: 7,
    summary: [
      "Kinder können von jedem Elternteil 400.000 € steuerfrei erhalten.",
      "Die Freibeträge leben alle zehn Jahre neu auf.",
      "Das selbst genutzte Familienheim kann unter Bedingungen steuerfrei übertragen werden.",
    ],
    excerpt:
      "Wer früh schenkt, statt nur zu vererben, kann Freibeträge mehrfach nutzen. Wir erklären die wichtigsten Regeln und typische Fehler.",
    image: { src: "/images/blog/erbschaft-schenkung-freibetraege-nutzen.jpg", alt: "Großeltern verbringen Zeit mit ihrer Enkelin" },
    body: [
      {
        type: "p",
        text: "Erbschaft- und Schenkungsteuer folgen denselben Regeln und denselben Freibeträgen. Der Unterschied liegt im Zeitpunkt: Eine Erbschaft fällt einmal an, Schenkungen lassen sich planen und wiederholen.",
      },
      { type: "h2", text: "Die persönlichen Freibeträge" },
      {
        type: "ul",
        items: [
          "Ehe- und eingetragene Lebenspartner: 500.000 €",
          "Kinder und Stiefkinder: 400.000 €",
          "Enkel: 200.000 €",
          "Geschwister, Nichten, Neffen und andere Personen: 20.000 €",
        ],
      },
      {
        type: "info",
        title: "Praxistipp",
        text: "Die Freibeträge gelten für jeden Schenker einzeln und erneuern sich nach zehn Jahren. Eltern können ihrem Kind so innerhalb von zwanzig Jahren bis zu 1,6 Mio. € steuerfrei übertragen.",
      },
      { type: "h2", text: "Die Zehn-Jahres-Regel" },
      {
        type: "p",
        text: "Alle Schenkungen derselben Person innerhalb von zehn Jahren werden zusammengerechnet. Wer früh beginnt, kann den Freibetrag also mehrfach ausschöpfen. Entscheidend ist das Datum der Ausführung — bei Immobilien in der Regel die Eintragung im Grundbuch.",
      },
      { type: "h2", text: "Das Familienheim" },
      {
        type: "media",
        image: { src: "/images/blog/erbschaft-schenkung-freibetraege-nutzen-detail.jpg", alt: "Unterzeichnung eines Vertrags" },
        items: [
          "Unter Ehegatten zu Lebzeiten steuerfrei übertragbar",
          "Im Erbfall an Kinder steuerfrei bis 200 m² Wohnfläche",
          "Voraussetzung: Selbstnutzung über zehn Jahre",
        ],
        text: "Wer vorzeitig auszieht, verliert die Befreiung rückwirkend — außer aus zwingenden Gründen.",
      },
      { type: "h2", text: "Typische Fehler" },
      {
        type: "ul",
        items: [
          "Schenkungen werden dem Finanzamt nicht innerhalb von drei Monaten angezeigt.",
          "Der Nießbrauch wird nicht vereinbart oder falsch bewertet.",
          "Ein Rückforderungsrecht fehlt im Vertrag.",
        ],
      },
      {
        type: "quote",
        text: "Die beste Nachfolgeplanung beginnt nicht mit dem Testament, sondern mit einer Übersicht über das gesamte Vermögen.",
      },
      {
        type: "p",
        text: "Wir erstellen mit Ihnen einen Plan, der Freibeträge, Immobilien und Unternehmensvermögen zusammen betrachtet — und stimmen ihn bei Bedarf mit Ihrem Notar ab.",
      },
    ],
  },
  {
    slug: "jahresabschluss-fristen-unterlagen",
    title: "Jahresabschluss: Fristen und Unterlagen im Überblick",
    category: "Unternehmen",
    date: "2025-11-18",
    readingTime: 5,
    summary: [
      "Kleine Kapitalgesellschaften haben sechs Monate Zeit für die Aufstellung.",
      "Offengelegt werden muss spätestens zwölf Monate nach Ende des Geschäftsjahres.",
      "Mit einer guten Vorbereitung sinken Aufwand und Kosten deutlich.",
    ],
    excerpt:
      "Inventur, offene Posten, Verträge: Was wir für Ihren Jahresabschluss brauchen und welche Fristen für Ihr Unternehmen gelten.",
    image: { src: "/images/blog/jahresabschluss-fristen-unterlagen.jpg", alt: "Buchhalterin bearbeitet Unterlagen für den Jahresabschluss" },
    body: [
      {
        type: "p",
        text: "Der Jahresabschluss ist mehr als eine Pflicht: Er zeigt, wo Ihr Unternehmen steht, und ist Grundlage für Gespräche mit Banken und Investoren. Je besser die Vorbereitung, desto schneller liegen die Zahlen vor.",
      },
      { type: "h2", text: "Die wichtigsten Fristen" },
      {
        type: "ol",
        items: [
          "Aufstellung: große und mittelgroße Kapitalgesellschaften drei Monate, kleine bis zu sechs Monate nach dem Stichtag.",
          "Feststellung durch die Gesellschafter: bei der GmbH innerhalb von acht bzw. elf Monaten.",
          "Offenlegung im Unternehmensregister: spätestens zwölf Monate nach dem Stichtag.",
        ],
      },
      {
        type: "info",
        title: "Gut zu wissen",
        text: "Wer die Offenlegung versäumt, muss mit einem Ordnungsgeldverfahren rechnen. Kleinstgesellschaften können ihre Bilanz hinterlegen, statt sie zu veröffentlichen.",
      },
      { type: "h2", text: "Diese Unterlagen brauchen wir" },
      {
        type: "media",
        image: { src: "/images/blog/jahresabschluss-fristen-unterlagen-detail.jpg", alt: "Inventur im Lager mit Scanner und Tablet" },
        items: [
          "Inventurlisten zum Stichtag",
          "Kontoauszüge und Saldenbestätigungen",
          "Listen offener Forderungen und Verbindlichkeiten",
          "Neue oder geänderte Verträge, Darlehen und Leasing",
        ],
      },
      { type: "h2", text: "So sparen Sie Zeit" },
      {
        type: "ul",
        items: [
          "Belege laufend digital übermitteln statt am Jahresende",
          "Offene Posten monatlich abstimmen",
          "Anlagenzugänge mit Rechnung und Nutzungsdauer melden",
          "Rückstellungen frühzeitig besprechen",
        ],
      },
      {
        type: "quote",
        text: "Ein Jahresabschluss, der im Frühjahr vorliegt, ist ein Werkzeug für Entscheidungen — einer im Herbst nur noch Pflichterfüllung.",
      },
      {
        type: "p",
        text: "Wir stimmen mit Ihnen einen Zeitplan ab und schicken Ihnen eine Checkliste, die zu Ihrem Unternehmen passt.",
      },
    ],
  },
  {
    slug: "firmenwagen-ein-prozent-oder-fahrtenbuch",
    title: "Firmenwagen: 1-%-Regel oder Fahrtenbuch?",
    category: "Unternehmen",
    date: "2025-10-21",
    readingTime: 6,
    summary: [
      "Bei der 1-%-Regel zählt der Bruttolistenpreis, nicht der Kaufpreis.",
      "Für E-Autos und Hybride gelten deutlich niedrigere Sätze.",
      "Ein Fahrtenbuch lohnt sich bei wenig Privatfahrten — wenn es sauber geführt wird.",
    ],
    excerpt:
      "Wie wird die private Nutzung des Firmenwagens versteuert? Wir vergleichen pauschale und genaue Methode und zeigen, wann sich das Fahrtenbuch rechnet.",
    image: { src: "/images/blog/firmenwagen-ein-prozent-oder-fahrtenbuch.jpg", alt: "Geschäftsmann neben einem Firmenwagen" },
    body: [
      {
        type: "p",
        text: "Wer einen Firmenwagen auch privat nutzt, muss diesen Vorteil versteuern — als Arbeitnehmer über die Lohnabrechnung, als Unternehmer über eine Entnahme. Dafür gibt es zwei Wege: die pauschale 1-%-Regel und das Fahrtenbuch.",
      },
      { type: "h2", text: "Die 1-%-Regel" },
      {
        type: "p",
        text: "Monatlich wird 1 % des inländischen Bruttolistenpreises zum Zeitpunkt der Erstzulassung angesetzt, dazu 0,03 % pro Entfernungskilometer zwischen Wohnung und erster Tätigkeitsstätte. Sonderausstattung zählt mit, ein Rabatt beim Kauf dagegen nicht.",
      },
      {
        type: "info",
        title: "Gut zu wissen",
        text: "Für reine Elektroautos wird unter bestimmten Voraussetzungen nur ein Viertel des Listenpreises angesetzt, für Plug-in-Hybride die Hälfte. Das macht den Unterschied zum Verbrenner oft größer als jede andere Stellschraube.",
      },
      { type: "h2", text: "Das Fahrtenbuch" },
      {
        type: "media",
        image: { src: "/images/blog/firmenwagen-ein-prozent-oder-fahrtenbuch-detail.jpg", alt: "Elektroauto wird an der Wallbox geladen" },
        items: [
          "Datum, Kilometerstand und Ziel jeder Fahrt",
          "Reisezweck und aufgesuchte Geschäftspartner",
          "Zeitnahe und lückenlose Eintragung",
          "Keine nachträglichen Änderungen ohne Protokoll",
        ],
        text: "Excel-Tabellen erkennt das Finanzamt nicht an — elektronische Fahrtenbücher müssen Änderungen dokumentieren.",
      },
      { type: "h2", text: "Was rechnet sich?" },
      {
        type: "p",
        text: "Das Fahrtenbuch lohnt sich vor allem bei teuren oder bereits abgeschriebenen Fahrzeugen und wenigen Privatfahrten. Wer viel privat fährt oder den Aufwand scheut, ist mit der 1-%-Regel meist besser bedient.",
      },
      {
        type: "quote",
        text: "Ein Fahrtenbuch, das bei der Prüfung verworfen wird, führt automatisch zur 1-%-Regel — oft für mehrere Jahre rückwirkend.",
      },
      {
        type: "p",
        text: "Wir rechnen beide Methoden für Ihr Fahrzeug durch und prüfen, ob sich ein Wechsel zum Jahresbeginn lohnt.",
      },
    ],
  },
  {
    slug: "investitionsabzugsbetrag-steuern-sparen",
    title: "Investitionsabzugsbetrag: Steuern sparen vor dem Kauf",
    category: "Gestaltung",
    date: "2025-09-30",
    readingTime: 5,
    summary: [
      "Bis zu 50 % der geplanten Anschaffungskosten lassen sich vorab abziehen.",
      "Voraussetzung: Gewinn bis 200.000 € im Jahr der Inanspruchnahme.",
      "Die Investition muss innerhalb von drei Jahren erfolgen.",
    ],
    excerpt:
      "Mit dem Investitionsabzugsbetrag senken kleine und mittlere Unternehmen ihre Steuer schon Jahre vor einer Anschaffung. So funktioniert es.",
    image: { src: "/images/blog/investitionsabzugsbetrag-steuern-sparen.jpg", alt: "Geschäftsführer und Mitarbeiter in der Produktion" },
    body: [
      {
        type: "p",
        text: "Planen Sie in den nächsten Jahren eine größere Anschaffung — eine Maschine, Fahrzeuge oder IT? Dann können Sie einen Teil der Kosten schon heute steuerlich geltend machen. Möglich macht das der Investitionsabzugsbetrag nach § 7g EStG.",
      },
      { type: "h2", text: "So funktioniert es" },
      {
        type: "ol",
        items: [
          "Sie ziehen bis zu 50 % der voraussichtlichen Anschaffungskosten vom Gewinn ab.",
          "Innerhalb von drei Jahren schaffen Sie das Wirtschaftsgut an.",
          "Der Abzugsbetrag wird dem Gewinn wieder hinzugerechnet und mindert gleichzeitig die Anschaffungskosten.",
        ],
      },
      {
        type: "info",
        title: "Praxistipp",
        text: "Zusätzlich ist im Jahr der Anschaffung eine Sonderabschreibung von bis zu 20 % möglich. Zusammen verschieben beide Instrumente einen großen Teil der Steuerlast in die Zukunft.",
      },
      { type: "h2", text: "Die Voraussetzungen" },
      {
        type: "media",
        image: { src: "/images/blog/investitionsabzugsbetrag-steuern-sparen-detail.jpg", alt: "Unternehmerin plant Investitionen am Laptop" },
        items: [
          "Gewinn höchstens 200.000 € im Abzugsjahr",
          "Bewegliches Wirtschaftsgut des Anlagevermögens",
          "Mindestens 90 % betriebliche Nutzung",
          "Verbleib im Betrieb bis zum Ende des Folgejahres",
        ],
      },
      { type: "h2", text: "Wenn die Investition ausbleibt" },
      {
        type: "p",
        text: "Wird nicht investiert, wird der Abzug im ursprünglichen Jahr rückgängig gemacht — mit Zinsen auf die Steuernachzahlung. Planen Sie deshalb realistisch.",
      },
      {
        type: "quote",
        text: "Der Investitionsabzugsbetrag ist kein Steuergeschenk, sondern ein Liquiditätsvorteil — und den sollte man gezielt einsetzen.",
      },
      {
        type: "p",
        text: "Wir besprechen Ihre Investitionspläne vor dem Jahresabschluss und nutzen den Abzug dort, wo er Ihnen am meisten bringt.",
      },
    ],
  },
];

export const ARTICLES: Article[] = [...BASE_ARTICLES, ...MORE_ARTICLES];

/** Blog archive: articles per page (/blog/, /blog/seite/2/, …) — one feature + 6 cards (two rows of 3). */
export const ARTICLES_PER_PAGE = 7;

export const articlesByDate = () => [...ARTICLES].sort((a, b) => b.date.localeCompare(a.date));

export const articlePageCount = () => Math.ceil(ARTICLES.length / ARTICLES_PER_PAGE);

export const articleBySlug = (slug: string) => ARTICLES.find((a) => a.slug === slug);

/** "18. September 2026" */
export const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString("de-DE", { day: "numeric", month: "long", year: "numeric" });

/** "18. Sept. 2026" — all article cards (the long date doesn't fit next to the category on the 660 step) */
export const formatDateShort = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString("de-DE", { day: "numeric", month: "short", year: "numeric" });
