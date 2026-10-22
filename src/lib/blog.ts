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
    image: { src: "/images/specializations/slide-6.jpg", alt: "Familie vor ihrem Haus" },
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
        image: { src: "/images/specializations/slide-7.jpg", alt: "Modellhaus mit Münzstapeln" },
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
    image: { src: "/images/services/documents.jpg", alt: "Unterlagen auf einem Schreibtisch" },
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
        image: { src: "/images/specializations/slide-3.jpg", alt: "Unterzeichnung von Dokumenten" },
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
    image: { src: "/images/specializations/slide-2.jpg", alt: "Besprechung zu Unternehmensstrukturen" },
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
        image: { src: "/images/specializations/slide-1.jpg", alt: "Handschlag nach einer Vertragsunterzeichnung" },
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
    image: { src: "/images/services/meeting.jpg", alt: "Beratungsgespräch in der Kanzlei" },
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
        image: { src: "/images/services/documents.jpg", alt: "Belege und Unterlagen auf dem Schreibtisch" },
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
    image: { src: "/images/specializations/slide-4.jpg", alt: "Generationenwechsel im Familienunternehmen" },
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
        image: { src: "/images/about/office.jpg", alt: "Zwei Generationen im Büro" },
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
    image: { src: "/images/specializations/slide-5.jpg", alt: "Digitale Buchhaltung am Laptop" },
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
        image: { src: "/images/services/meeting.jpg", alt: "Gemeinsamer Blick auf aktuelle Zahlen" },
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
    image: { src: "/images/services/park.jpg", alt: "Mitarbeitende in einer Pause im Park" },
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
        image: { src: "/images/specializations/slide-3.jpg", alt: "Besprechung zur Lohnabrechnung" },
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

/** TEMPORARY: copies of the 7 articles one year earlier, to see the blog pagination (7 per page) — remove before launch. */
const COPIES: Article[] = BASE_ARTICLES.map((a) => ({ ...a, slug: `${a.slug}-2`, date: `${Number(a.date.slice(0, 4)) - 1}${a.date.slice(4)}` }));

export const ARTICLES: Article[] = [...BASE_ARTICLES, ...COPIES];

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
