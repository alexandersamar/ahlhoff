import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Datenschutzerklärung – Dr. Ahlhoff GmbH",
  description: "Informationen zur Verarbeitung personenbezogener Daten auf der Website der Dr. Ahlhoff GmbH.",
  alternates: { canonical: "/datenschutz/", languages: { de: "/datenschutz/", en: "/en/privacy/" } },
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
 * fonts are self-hosted; the map (OpenFreeMap) and the help center iframe (fragdeinekanzlei.de) load only after consent; the form opens the visitor's e-mail program.
 * Hosting (incl. AV contract), Art. 21 and the data protection officer: verbatim from the old site; Speicherdauer, Rechtsgrundlagen,
 * Empfänger and Server-Log-Dateien: eRecht24 template wording; map provider data from openfreemap.org/privacy (checked 2026-10-21).
 * TODO: name the hosting provider once chosen (add a USA transfer section if it is a US provider); legal review by the client.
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
      {/* verbatim from the old site's policy */}
      <h3>Externes Hosting</h3>
      <p>
        Diese Website wird bei einem externen Dienstleister gehostet (Hoster). Die personenbezogenen Daten, die auf dieser Website erfasst
        werden, werden auf den Servern des Hosters gespeichert. Hierbei kann es sich v. a. um IP-Adressen, Kontaktanfragen, Meta- und
        Kommunikationsdaten, Vertragsdaten, Kontaktdaten, Namen, Websitezugriffe und sonstige Daten, die über eine Website generiert werden,
        handeln.
      </p>
      <p>
        Der Einsatz des Hosters erfolgt zum Zwecke der Vertragserfüllung gegenüber unseren potenziellen und bestehenden Kunden (Art. 6 Abs. 1
        lit. b DSGVO) und im Interesse einer sicheren, schnellen und effizienten Bereitstellung unseres Online-Angebots durch einen
        professionellen Anbieter (Art. 6 Abs. 1 lit. f DSGVO).
      </p>
      <p>
        Unser Hoster wird Ihre Daten nur insoweit verarbeiten, wie dies zur Erfüllung seiner Leistungspflichten erforderlich ist und unsere
        Weisungen in Bezug auf diese Daten befolgen.
      </p>
      <h3>Abschluss eines Vertrages über Auftragsverarbeitung</h3>
      <p>
        Um die datenschutzkonforme Verarbeitung zu gewährleisten, haben wir einen Vertrag über Auftragsverarbeitung mit unserem Hoster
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
        Verarbeitung von personenbezogenen Daten (z. B. Namen, E-Mail-Adressen o. Ä.) entscheidet.
      </p>
      {/* standard section (eRecht24 template wording) */}
      <h3>Speicherdauer</h3>
      <p>
        Soweit innerhalb dieser Datenschutzerklärung keine speziellere Speicherdauer genannt wurde, verbleiben Ihre personenbezogenen Daten bei
        uns, bis der Zweck für die Datenverarbeitung entfällt. Wenn Sie ein berechtigtes Löschersuchen geltend machen oder eine Einwilligung
        zur Datenverarbeitung widerrufen, werden Ihre Daten gelöscht, sofern wir keine anderen rechtlich zulässigen Gründe für die
        Speicherung Ihrer personenbezogenen Daten haben (z. B. steuer- oder handelsrechtliche Aufbewahrungsfristen); im letztgenannten Fall
        erfolgt die Löschung nach Fortfall dieser Gründe.
      </p>
      {/* standard section (eRecht24 template wording) */}
      <h3>Allgemeine Hinweise zu den Rechtsgrundlagen der Datenverarbeitung auf dieser Website</h3>
      <p>
        Sofern Sie in die Datenverarbeitung eingewilligt haben, verarbeiten wir Ihre personenbezogenen Daten auf Grundlage von Art. 6 Abs. 1
        lit. a DSGVO. Sofern Sie in die Speicherung von Cookies oder in den Zugriff auf Informationen in Ihr Endgerät (z. B. via
        Device-Fingerprinting) eingewilligt haben, erfolgt die Datenverarbeitung zusätzlich auf Grundlage von § 25 Abs. 1 TDDDG. Die
        Einwilligung ist jederzeit widerrufbar. Sind Ihre Daten zur Vertragserfüllung oder zur Durchführung vorvertraglicher Maßnahmen
        erforderlich, verarbeiten wir Ihre Daten auf Grundlage des Art. 6 Abs. 1 lit. b DSGVO. Des Weiteren verarbeiten wir Ihre Daten,
        sofern diese zur Erfüllung einer rechtlichen Verpflichtung erforderlich sind, auf Grundlage von Art. 6 Abs. 1 lit. c DSGVO. Die
        Datenverarbeitung kann ferner auf Grundlage unseres berechtigten Interesses nach Art. 6 Abs. 1 lit. f DSGVO erfolgen. Über die
        jeweils im Einzelfall einschlägigen Rechtsgrundlagen wird in den folgenden Absätzen dieser Datenschutzerklärung informiert.
      </p>
      {/* standard section (eRecht24 template wording) */}
      <h3>Empfänger von personenbezogenen Daten</h3>
      <p>
        Im Rahmen unserer Geschäftstätigkeit arbeiten wir mit verschiedenen externen Stellen zusammen. Dabei ist teilweise auch eine
        Übermittlung von personenbezogenen Daten an diese externen Stellen erforderlich. Wir geben personenbezogene Daten nur dann an externe
        Stellen weiter, wenn dies im Rahmen einer Vertragserfüllung erforderlich ist, wenn wir gesetzlich hierzu verpflichtet sind (z. B.
        Weitergabe von Daten an Steuerbehörden), wenn wir ein berechtigtes Interesse nach Art. 6 Abs. 1 lit. f DSGVO an der Weitergabe haben
        oder wenn eine sonstige Rechtsgrundlage die Datenweitergabe erlaubt. Beim Einsatz von Auftragsverarbeitern geben wir
        personenbezogene Daten unserer Kunden nur auf Grundlage eines gültigen Vertrags über Auftragsverarbeitung weiter.
      </p>
      {/* verbatim from the old site's policy */}
      <h3>Gesetzlich vorgeschriebener Datenschutzbeauftragter</h3>
      <p>Wir haben für unser Unternehmen einen Datenschutzbeauftragten bestellt.</p>
      <address>
        Dr. Ahlhoff GmbH
        <br />
        Steuerberatungsgesellschaft Treuhandgesellschaft
        <br />
        Herr Dahma
        <br />
        Kaiserdamm 31
        <br />
        14057 Berlin
        <br />
        Telefon: <a href="tel:+49303069850">030 / 30 69 85 0</a>
        <br />
        E-Mail: <a href="mailto:email@ahlhoff.de">email@ahlhoff.de</a>
      </address>
      <h3>Widerruf Ihrer Einwilligung zur Datenverarbeitung</h3>
      <p>
        Einige Datenverarbeitungsvorgänge sind nur mit Ihrer ausdrücklichen Einwilligung möglich. Sie können eine bereits erteilte Einwilligung
        jederzeit widerrufen — für die Einstellungen dieser Website über den Link „Cookie-Einstellungen“ im Fußbereich. Die Rechtmäßigkeit der
        bis zum Widerruf erfolgten Datenverarbeitung bleibt vom Widerruf unberührt.
      </p>
      {/* verbatim from the old site's policy (capitals as there) */}
      <h3>Widerspruchsrecht gegen die Datenerhebung in besonderen Fällen sowie gegen Direktwerbung (Art. 21 DSGVO)</h3>
      <p>
        WENN DIE DATENVERARBEITUNG AUF GRUNDLAGE VON ART. 6 ABS. 1 LIT. E ODER F DSGVO ERFOLGT, HABEN SIE JEDERZEIT DAS RECHT, AUS GRÜNDEN, DIE
        SICH AUS IHRER BESONDEREN SITUATION ERGEBEN, GEGEN DIE VERARBEITUNG IHRER PERSONENBEZOGENEN DATEN WIDERSPRUCH EINZULEGEN; DIES GILT
        AUCH FÜR EIN AUF DIESE BESTIMMUNGEN GESTÜTZTES PROFILING. DIE JEWEILIGE RECHTSGRUNDLAGE, AUF DENEN EINE VERARBEITUNG BERUHT, ENTNEHMEN
        SIE DIESER DATENSCHUTZERKLÄRUNG. WENN SIE WIDERSPRUCH EINLEGEN, WERDEN WIR IHRE BETROFFENEN PERSONENBEZOGENEN DATEN NICHT MEHR
        VERARBEITEN, ES SEI DENN, WIR KÖNNEN ZWINGENDE SCHUTZWÜRDIGE GRÜNDE FÜR DIE VERARBEITUNG NACHWEISEN, DIE IHRE INTERESSEN, RECHTE UND
        FREIHEITEN ÜBERWIEGEN ODER DIE VERARBEITUNG DIENT DER GELTENDMACHUNG, AUSÜBUNG ODER VERTEIDIGUNG VON RECHTSANSPRÜCHEN (WIDERSPRUCH
        NACH ART. 21 ABS. 1 DSGVO).
      </p>
      <p>
        WERDEN IHRE PERSONENBEZOGENEN DATEN VERARBEITET, UM DIREKTWERBUNG ZU BETREIBEN, SO HABEN SIE DAS RECHT, JEDERZEIT WIDERSPRUCH GEGEN DIE
        VERARBEITUNG SIE BETREFFENDER PERSONENBEZOGENER DATEN ZUM ZWECKE DERARTIGER WERBUNG EINZULEGEN; DIES GILT AUCH FÜR DAS PROFILING, SOWEIT
        ES MIT SOLCHER DIREKTWERBUNG IN VERBINDUNG STEHT. WENN SIE WIDERSPRECHEN, WERDEN IHRE PERSONENBEZOGENEN DATEN ANSCHLIESSEND NICHT MEHR
        ZUM ZWECKE DER DIREKTWERBUNG VERWENDET (WIDERSPRUCH NACH ART. 21 ABS. 2 DSGVO).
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
      {/* standard section (eRecht24 template wording) */}
      <h3>Server-Log-Dateien</h3>
      <p>
        Der Provider der Seiten erhebt und speichert automatisch Informationen in so genannten Server-Log-Dateien, die Ihr Browser automatisch
        an uns übermittelt. Dies sind: Browsertyp und Browserversion, verwendetes Betriebssystem, Referrer URL, Hostname des zugreifenden
        Rechners, Uhrzeit der Serveranfrage und IP-Adresse. Eine Zusammenführung dieser Daten mit anderen Datenquellen wird nicht vorgenommen.
      </p>
      <p>
        Die Erfassung dieser Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Der Websitebetreiber hat ein berechtigtes Interesse an
        der technisch fehlerfreien Darstellung und der Optimierung seiner Website — hierzu müssen die Server-Log-Files erfasst werden.
      </p>
      <h3>Keine Tracking-Cookies, lokale Einstellungen</h3>
      <p>
        Diese Website setzt keine Analyse-, Marketing- oder Tracking-Cookies. Ihre Auswahl im Cookie-Hinweis („Alle akzeptieren“ / „Nur
        notwendige“) sowie eine Freigabe der Karte oder des Hilfecenters werden ausschließlich lokal in Ihrem Browser gespeichert (Local Storage), damit wir Sie nicht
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
      {/* eRecht24 template "Google Fonts (lokales Hosting)" + the font names; next/font serves the files from our own server */}
      <h3>Google Fonts (lokales Hosting)</h3>
      <p>
        Diese Seite nutzt zur einheitlichen Darstellung von Schriftarten so genannte Google Fonts (Hanken Grotesk und Barlow Condensed), die
        von Google bereitgestellt werden. Die Google Fonts sind lokal installiert. Eine Verbindung zu Servern von Google findet dabei nicht
        statt.
      </p>
      <p>
        Weitere Informationen zu Google Fonts finden Sie unter{" "}
        <a href="https://developers.google.com/fonts/faq" target="_blank" rel="noopener noreferrer">
          https://developers.google.com/fonts/faq
        </a>{" "}
        und in der Datenschutzerklärung von Google:{" "}
        <a href="https://policies.google.com/privacy?hl=de" target="_blank" rel="noopener noreferrer">
          https://policies.google.com/privacy?hl=de
        </a>
        .
      </p>
      <h3>Karte (OpenFreeMap / OpenStreetMap)</h3>
      <p>
        Auf der Startseite und der Kontaktseite können Sie eine interaktive Karte anzeigen. Die Kartendaten werden vom Dienst OpenFreeMap
        (tiles.openfreemap.org) auf Basis von OpenStreetMap-Daten geladen. Anbieter ist die Hyperknot Software Kft., Ungarn. Die Karte wird
        erst geladen, nachdem Sie dies im Cookie-Hinweis („Alle akzeptieren“) oder direkt auf der Karte erlaubt haben. Dabei wird Ihre
        IP-Adresse an die Server von OpenFreeMap übertragen. Rechtsgrundlage ist Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1
        TDDDG), die Sie jederzeit über „Cookie-Einstellungen“ im Fußbereich widerrufen können.
      </p>
      <p>
        Nach Angaben des Anbieters werden keine Cookies gesetzt; Server-Logs enthalten standardmäßig keine IP-Adressen und werden nach 7 Tagen
        gelöscht. Für die Auslieferung kann der Content-Delivery-Dienst Cloudflare (Cloudflare, Inc., USA) eingesetzt werden; eine Übermittlung
        in die USA ist dabei nicht ausgeschlossen. Cloudflare stützt sich nach eigenen Angaben auf seine Zertifizierung nach dem EU-US Data
        Privacy Framework. Details finden Sie in der Datenschutzerklärung von OpenFreeMap:{" "}
        <a href="https://openfreemap.org/privacy/" target="_blank" rel="noopener noreferrer">
          https://openfreemap.org/privacy/
        </a>
        .
      </p>
      {/* TODO (client / lawyer): name the provider of fragdeinekanzlei.de (company, address) and, if they process data for us, an AVV */}
      <h3>Hilfecenter (fragdeinekanzlei.de)</h3>
      <p>
        Auf der Seite „Hilfecenter“ binden wir das Hilfe-Center für Mandanten von fragdeinekanzlei.de ein. Die Inhalte werden erst geladen,
        nachdem Sie dies im Cookie-Hinweis („Alle akzeptieren“) oder direkt auf der Seite erlaubt haben. Dabei wird Ihre IP-Adresse an die
        Server des Anbieters übertragen; das Hilfe-Center wird mit der Plattform GitBook betrieben. Rechtsgrundlage ist Ihre Einwilligung
        (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG), die Sie jederzeit über „Cookie-Einstellungen“ im Fußbereich widerrufen können.
      </p>
      <p>
        Das Hilfe-Center enthält eine Suchfunktion mit KI-Assistent. Bitte geben Sie dort keine personenbezogenen Daten ein — etwa Namen,
        Steuernummern, Kontodaten oder Angaben zu Ihrem konkreten Fall. Für die Verarbeitung im Hilfe-Center gelten zusätzlich die
        Datenschutzbestimmungen des Anbieters.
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
