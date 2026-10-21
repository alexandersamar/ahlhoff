import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Impressum – Dr. Ahlhoff GmbH",
  description: "Impressum der Dr. Ahlhoff GmbH, Steuerberatungsgesellschaft Treuhandgesellschaft, Kaiserdamm 31, 14057 Berlin.",
};

/*
 * Taken from the current site (ahlhoff.de/impressum), updated: § 5 TMG → § 5 DDG (TMG replaced on 14.05.2024),
 * EU ODR platform removed (discontinued 20.07.2025). TODO (client): confirm "Vertreten durch" (the new site names
 * Karsten Ahlhoff and Dr. Lars Hemling as managing directors) and add USt-IdNr. / Berufshaftpflicht if required.
 */
export default function ImpressumPage() {
  return (
    <LegalPage crumb={{ label: "Impressum", href: ROUTES.impressum }} eyebrow="Rechtliches" title="Impressum">
      <h2>Angaben gemäß § 5 DDG</h2>
      <p>
        Dr. Ahlhoff GmbH, Steuerberatungsgesellschaft Treuhandgesellschaft
        <br />
        Kaiserdamm 31
        <br />
        14057 Berlin
      </p>
      <p>
        Handelsregister: HRB 10855
        <br />
        Registergericht: Amtsgericht Charlottenburg
      </p>
      <p>
        <strong>Vertreten durch:</strong>
        <br />
        Dr. Jürgen Ahlhoff
      </p>

      <h2>Kontakt</h2>
      <p>
        Telefon: <a href="tel:+49303069850">(030) 306985-0</a>
        <br />
        E-Mail: <a href="mailto:email@ahlhoff.de">email@ahlhoff.de</a>
      </p>

      <h2>Berufsbezeichnung und berufsrechtliche Regelungen</h2>
      <p>
        Berufsbezeichnung: Steuerberater
        <br />
        Zuständige Kammer: Steuerberaterkammer Berlin
        <br />
        Verliehen in: Deutschland
      </p>
      <p>Es gelten folgende berufsrechtliche Regelungen:</p>
      <ul>
        <li>Steuerberatungsgesetz (StBerG)</li>
        <li>Durchführungsverordnungen zum Steuerberatungsgesetz (DVStB)</li>
        <li>Berufsordnung (BOStB)</li>
        <li>Steuerberatervergütungsverordnung (StBVV)</li>
      </ul>
      <p>
        Die Regelungen sind einsehbar unter{" "}
        <a href="https://www.bstbk.de/de/" target="_blank" rel="noopener noreferrer">
          www.bstbk.de
        </a>
        .
      </p>

      <h2>Verbraucherstreitbeilegung / Universalschlichtungsstelle</h2>
      <p>Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>

      <h2>Haftung für Inhalte</h2>
      <p>
        Als Diensteanbieter sind wir für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Wir sind als
        Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu
        forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
      </p>
      <p>
        Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt.
        Eine diesbezügliche Haftung ist jedoch erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich. Bei Bekanntwerden
        von entsprechenden Rechtsverletzungen werden wir diese Inhalte umgehend entfernen.
      </p>

      <h2>Haftung für Links</h2>
      <p>
        Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese
        fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der
        Seiten verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße überprüft. Rechtswidrige
        Inhalte waren zum Zeitpunkt der Verlinkung nicht erkennbar.
      </p>
      <p>
        Eine permanente inhaltliche Kontrolle der verlinkten Seiten ist jedoch ohne konkrete Anhaltspunkte einer Rechtsverletzung nicht
        zumutbar. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Links umgehend entfernen.
      </p>

      <h2>Urheberrecht</h2>
      <p>
        Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die
        Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der
        schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers. Downloads und Kopien dieser Seite sind nur für den privaten, nicht
        kommerziellen Gebrauch gestattet.
      </p>
      <p>
        Soweit die Inhalte auf dieser Seite nicht vom Betreiber erstellt wurden, werden die Urheberrechte Dritter beachtet. Insbesondere werden
        Inhalte Dritter als solche gekennzeichnet. Sollten Sie trotzdem auf eine Urheberrechtsverletzung aufmerksam werden, bitten wir um einen
        entsprechenden Hinweis. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Inhalte umgehend entfernen.
      </p>
    </LegalPage>
  );
}
