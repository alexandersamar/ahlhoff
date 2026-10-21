import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Datenschutzerklärung – Dr. Ahlhoff GmbH",
  description: "Informationen zur Verarbeitung personenbezogener Daten auf der Website der Dr. Ahlhoff GmbH.",
};

const TOC = [
  { id: "ueberblick", label: "Datenschutz auf einen Blick" },
  { id: "hosting", label: "Hosting" },
  { id: "allgemeine-hinweise", label: "Allgemeine Hinweise" },
  { id: "datenerfassung", label: "Datenerfassung" },
  { id: "plugins", label: "Plugins und Tools" },
];

/*
 * Based on the current site's privacy policy (ahlhoff.de/datenschutzerklaerung), rewritten for what THIS site does:
 * static hosting, no analytics, no tracking cookies; the consent choice is kept in the browser (localStorage);
 * fonts are self-hosted; the map (OpenFreeMap) loads only after consent; the form opens the visitor's e-mail program.
 * TODO (client / legal review): name the hosting provider, confirm the data protection officer.
 */
export default function DatenschutzPage() {
  return (
    <LegalPage
      eyebrow="Rechtliches"
      toc={TOC}
      title="Datenschutzerklärung"
      intro="Der Schutz Ihrer persönlichen Daten ist uns ein besonderes Anliegen. Hier erfahren Sie, welche Daten beim Besuch dieser Website verarbeitet werden."
    >
      <h2 id="ueberblick">1. Datenschutz auf einen Blick</h2>
      <h3>Allgemeine Hinweise</h3>
      <p>
        Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website
        besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.
      </p>
      <h3>Wer ist verantwortlich für die Datenerfassung auf dieser Website?</h3>
      <p>
        Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Dessen Kontaktdaten finden Sie im Abschnitt „Hinweis zur
        verantwortlichen Stelle“ sowie im <Link href={ROUTES.impressum}>Impressum</Link>.
      </p>
      <h3>Wie erfassen wir Ihre Daten?</h3>
      <p>
        Ihre Daten werden zum einen dadurch erhoben, dass Sie uns diese mitteilen — etwa per E-Mail, Telefon oder über das Anfrageformular.
        Andere Daten werden automatisch beim Besuch der Website durch die IT-Systeme unseres Hosters erfasst. Das sind vor allem technische
        Daten (z. B. Internetbrowser, Betriebssystem oder Uhrzeit des Seitenaufrufs).
      </p>
      <h3>Wofür nutzen wir Ihre Daten?</h3>
      <p>
        Die technischen Daten werden erhoben, um eine fehlerfreie Bereitstellung der Website zu gewährleisten. Eine Analyse Ihres
        Nutzerverhaltens findet nicht statt — wir setzen keine Analyse- oder Tracking-Werkzeuge ein.
      </p>
      <h3>Welche Rechte haben Sie bezüglich Ihrer Daten?</h3>
      <p>
        Sie haben jederzeit das Recht, unentgeltlich Auskunft über Herkunft, Empfänger und Zweck Ihrer gespeicherten personenbezogenen Daten zu
        erhalten. Sie haben außerdem ein Recht, die Berichtigung oder Löschung dieser Daten zu verlangen. Wenn Sie eine Einwilligung zur
        Datenverarbeitung erteilt haben, können Sie diese jederzeit für die Zukunft widerrufen. Außerdem haben Sie das Recht, unter bestimmten
        Umständen die Einschränkung der Verarbeitung zu verlangen, sowie ein Beschwerderecht bei der zuständigen Aufsichtsbehörde.
      </p>

      <h2 id="hosting">2. Hosting</h2>
      <h3>Externes Hosting</h3>
      <p>
        Diese Website wird bei einem externen Dienstleister gehostet (Hoster). Beim Aufruf der Website werden die Server-Logdaten (z. B.
        IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, Browser und Betriebssystem) auf den Servern des Hosters verarbeitet. Der Einsatz des
        Hosters erfolgt im Interesse einer sicheren, schnellen und effizienten Bereitstellung unseres Online-Angebots (Art. 6 Abs. 1 lit. f
        DSGVO).
      </p>
      <p>
        Um die datenschutzkonforme Verarbeitung zu gewährleisten, haben wir mit unserem Hoster einen Vertrag über Auftragsverarbeitung
        geschlossen.
      </p>

      <h2 id="allgemeine-hinweise">3. Allgemeine Hinweise und Pflichtinformationen</h2>
      <h3>Datenschutz</h3>
      <p>
        Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend den gesetzlichen Datenschutzvorschriften sowie dieser
        Datenschutzerklärung. Wir weisen darauf hin, dass die Datenübertragung im Internet (z. B. bei der Kommunikation per E-Mail)
        Sicherheitslücken aufweisen kann. Ein lückenloser Schutz der Daten vor dem Zugriff durch Dritte ist nicht möglich.
      </p>
      <h3>Hinweis zur verantwortlichen Stelle</h3>
      <address>
        Dr. Ahlhoff GmbH
        <br />
        Steuerberatungsgesellschaft Treuhandgesellschaft
        <br />
        Kaiserdamm 31
        <br />
        14057 Berlin
        <br />
        Telefon: <a href="tel:+49303069850">(030) 306985-0</a>
        <br />
        E-Mail: <a href="mailto:email@ahlhoff.de">email@ahlhoff.de</a>
      </address>
      <p>
        Verantwortliche Stelle ist die natürliche oder juristische Person, die allein oder gemeinsam mit anderen über die Zwecke und Mittel der
        Verarbeitung von personenbezogenen Daten entscheidet.
      </p>
      <h3>Datenschutzbeauftragter</h3>
      <p>
        Wir haben für unser Unternehmen einen Datenschutzbeauftragten bestellt. Sie erreichen ihn unter der oben genannten Anschrift mit dem
        Zusatz „Datenschutzbeauftragter“ oder per E-Mail an <a href="mailto:email@ahlhoff.de">email@ahlhoff.de</a>.
      </p>
      <h3>Widerruf Ihrer Einwilligung zur Datenverarbeitung</h3>
      <p>
        Einige Datenverarbeitungsvorgänge sind nur mit Ihrer ausdrücklichen Einwilligung möglich. Sie können eine bereits erteilte Einwilligung
        jederzeit widerrufen — für die Einstellungen dieser Website über den Link „Cookie-Einstellungen“ im Fußbereich. Die Rechtmäßigkeit der
        bis zum Widerruf erfolgten Datenverarbeitung bleibt vom Widerruf unberührt.
      </p>
      <h3>Widerspruchsrecht gegen die Datenerhebung in besonderen Fällen (Art. 21 DSGVO)</h3>
      <p>
        Wenn die Datenverarbeitung auf Grundlage von Art. 6 Abs. 1 lit. e oder f DSGVO erfolgt, haben Sie jederzeit das Recht, aus Gründen, die
        sich aus Ihrer besonderen Situation ergeben, gegen die Verarbeitung Ihrer personenbezogenen Daten Widerspruch einzulegen. Wir
        verarbeiten Ihre Daten dann nicht mehr, es sei denn, wir können zwingende schutzwürdige Gründe für die Verarbeitung nachweisen, die
        Ihre Interessen, Rechte und Freiheiten überwiegen, oder die Verarbeitung dient der Geltendmachung, Ausübung oder Verteidigung von
        Rechtsansprüchen.
      </p>
      <h3>Beschwerderecht bei der zuständigen Aufsichtsbehörde</h3>
      <p>
        Im Falle von Verstößen gegen die DSGVO steht Ihnen ein Beschwerderecht bei einer Aufsichtsbehörde zu, insbesondere in dem Mitgliedstaat
        Ihres gewöhnlichen Aufenthalts, Ihres Arbeitsplatzes oder des Orts des mutmaßlichen Verstoßes.
      </p>
      <h3>Recht auf Datenübertragbarkeit</h3>
      <p>
        Sie haben das Recht, Daten, die wir auf Grundlage Ihrer Einwilligung oder in Erfüllung eines Vertrags automatisiert verarbeiten, an sich
        oder an einen Dritten in einem gängigen, maschinenlesbaren Format aushändigen zu lassen.
      </p>
      <h3>Auskunft, Berichtigung, Löschung und Einschränkung</h3>
      <p>
        Sie haben im Rahmen der geltenden gesetzlichen Bestimmungen jederzeit das Recht auf unentgeltliche Auskunft über Ihre gespeicherten
        personenbezogenen Daten, deren Herkunft und Empfänger und den Zweck der Datenverarbeitung sowie ggf. ein Recht auf Berichtigung,
        Löschung oder Einschränkung der Verarbeitung dieser Daten. Hierzu können Sie sich jederzeit an uns wenden.
      </p>
      <h3>SSL- bzw. TLS-Verschlüsselung</h3>
      <p>
        Diese Seite nutzt aus Sicherheitsgründen eine SSL- bzw. TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennen Sie daran, dass die
        Adresszeile des Browsers mit „https://“ beginnt und ein Schloss-Symbol angezeigt wird.
      </p>

      <h2 id="datenerfassung">4. Datenerfassung auf dieser Website</h2>
      <h3>Keine Tracking-Cookies, lokale Einstellungen</h3>
      <p>
        Diese Website setzt keine Analyse-, Marketing- oder Tracking-Cookies. Ihre Auswahl im Cookie-Hinweis („Alle akzeptieren“ / „Nur
        notwendige“) sowie eine Freigabe der Karte werden ausschließlich lokal in Ihrem Browser gespeichert (Local Storage), damit wir Sie nicht
        bei jedem Besuch erneut fragen. Diese Angaben werden nicht an uns oder Dritte übertragen. Sie können sie jederzeit über
        „Cookie-Einstellungen“ im Fußbereich zurücksetzen oder in Ihrem Browser löschen. Rechtsgrundlage ist § 25 Abs. 2 Nr. 2 TDDDG.
      </p>
      <h3>Anfrageformular</h3>
      <p>
        Das Anfrageformular sendet keine Daten an einen Server: Beim Absenden öffnet sich Ihr E-Mail-Programm mit einer vorausgefüllten
        Nachricht an uns. Erst wenn Sie diese E-Mail selbst absenden, erhalten wir Ihre Angaben (z. B. Name, Telefonnummer, E-Mail-Adresse,
        Anliegen). Wir verarbeiten sie zur Bearbeitung Ihrer Anfrage und für Anschlussfragen (Art. 6 Abs. 1 lit. b DSGVO bzw. Art. 6 Abs. 1
        lit. f DSGVO) und löschen sie, sobald der Zweck entfällt und keine gesetzlichen Aufbewahrungspflichten entgegenstehen.
      </p>
      <h3>Anfrage per E-Mail oder Telefon</h3>
      <p>
        Wenn Sie uns per E-Mail oder Telefon kontaktieren, wird Ihre Anfrage inklusive aller daraus hervorgehenden personenbezogenen Daten zum
        Zwecke der Bearbeitung Ihres Anliegens bei uns gespeichert und verarbeitet. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.
      </p>

      <h2 id="plugins">5. Plugins und Tools</h2>
      <h3>Schriftarten</h3>
      <p>
        Die auf dieser Website verwendeten Schriftarten (Hanken Grotesk, Barlow Condensed) sind lokal auf unserem Server eingebunden. Beim
        Aufruf der Seite findet keine Verbindung zu Servern von Google oder anderen Anbietern statt.
      </p>
      <h3>Karte (OpenFreeMap / OpenStreetMap)</h3>
      <p>
        Auf der Kontaktseite können Sie eine interaktive Karte anzeigen. Die Kartendaten werden vom Dienst OpenFreeMap auf Basis von
        OpenStreetMap-Daten geladen. Die Karte wird erst geladen, nachdem Sie dies im Cookie-Hinweis („Alle akzeptieren“) oder direkt auf der
        Karte erlaubt haben. Dabei wird Ihre IP-Adresse an die Server von OpenFreeMap übertragen. Rechtsgrundlage ist Ihre Einwilligung (Art. 6
        Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG), die Sie jederzeit widerrufen können.
      </p>
      <h3>Routenplanung und soziale Netzwerke</h3>
      <p>
        Der Button „Route planen“ sowie die Symbole von Facebook, LinkedIn und XING sind einfache Links. Es werden keine Inhalte dieser Anbieter
        eingebunden; Daten werden erst übertragen, wenn Sie einen Link anklicken und die Seite des jeweiligen Anbieters öffnen. Dort gelten die
        Datenschutzbestimmungen des jeweiligen Anbieters.
      </p>
    </LegalPage>
  );
}
