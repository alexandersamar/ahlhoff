import Link from "next/link";

/*
 * English courtesy translation of the Datenschutz body (src/app/datenschutz/page.tsx) — everything inside <LegalPage>.
 * h2 ids are the same as on the German page (the TOC links to them).
 * The link to the legal notice points to the English page /en/legal-notice/ (ROUTES has no English entries yet).
 */
export default function PrivacyContent() {
  return (
    <>
      <p>This is a courtesy translation. Only the German version is legally binding.</p>

      <h2 id="ueberblick">1. Data protection at a glance</h2>
      <h3>General information</h3>
      <p>
        The following information provides a simple overview of what happens to your personal data when you visit this website. Personal
        data is any data by which you can be personally identified.
      </p>
      <h3>Who is responsible for collecting data on this website?</h3>
      <p>
        Data processing on this website is carried out by the website operator. Their contact details can be found in the section “Information
        on the controller” and in the <Link href="/en/legal-notice/">legal notice</Link>.
      </p>
      <h3>How do we collect your data?</h3>
      <p>
        On the one hand, your data is collected when you provide it to us — for example by e-mail, by telephone or via the enquiry form.
        Other data is collected automatically by our hosting provider’s IT systems when you visit the website. This is primarily technical
        data (e.g. internet browser, operating system or time of the page view).
      </p>
      <h3>What do we use your data for?</h3>
      <p>
        The technical data is collected to ensure that the website is provided without errors. Your user behaviour is not analysed — we do
        not use any analytics or tracking tools.
      </p>
      <h3>What rights do you have regarding your data?</h3>
      <p>
        You have the right at any time to receive information free of charge about the origin, recipients and purpose of your stored personal
        data. You also have the right to request the rectification or erasure of this data. If you have given your consent to data
        processing, you can withdraw it at any time with effect for the future. In addition, you have the right, under certain
        circumstances, to request the restriction of processing, as well as the right to lodge a complaint with the competent supervisory
        authority.
      </p>

      <h2 id="hosting">2. Hosting</h2>
      {/* verbatim from the old site's policy */}
      <h3>External hosting</h3>
      <p>
        This website is hosted by an external service provider (hosting provider). The personal data collected on this website is stored on
        the hosting provider’s servers. This may include, in particular, IP addresses, contact requests, meta and communication data,
        contract data, contact details, names, website access data and other data generated via a website.
      </p>
      <p>
        The hosting provider is used for the purpose of fulfilling contracts with our potential and existing clients (Art. 6 (1) (b) GDPR
        (DSGVO)) and in the interest of the secure, fast and efficient provision of our online services by a professional provider (Art. 6
        (1) (f) GDPR).
      </p>
      <p>
        Our hosting provider will only process your data to the extent necessary to fulfil its service obligations and will follow our
        instructions with regard to this data.
      </p>
      <h3>Conclusion of a data processing agreement</h3>
      <p>To ensure processing in compliance with data protection law, we have concluded a data processing agreement with our hosting provider.</p>

      <h2 id="allgemeine-hinweise">3. General information and mandatory information</h2>
      <h3>Data protection</h3>
      <p>
        We treat your personal data confidentially and in accordance with the statutory data protection regulations and this privacy policy.
        Please note that data transmission over the internet (e.g. when communicating by e-mail) may have security vulnerabilities. Complete
        protection of data against access by third parties is not possible.
      </p>
      <h3>Information on the controller</h3>
      <address>
        Dr. Ahlhoff GmbH
        <br />
        Steuerberatungsgesellschaft Treuhandgesellschaft
        <br />
        Kaiserdamm 31
        <br />
        14057 Berlin
        <br />
        Phone: <a href="tel:+49303069850">(030) 306985-0</a>
        <br />
        E-mail: <a href="mailto:email@ahlhoff.de">email@ahlhoff.de</a>
      </address>
      <p>
        The controller is the natural or legal person who, alone or jointly with others, determines the purposes and means of the processing
        of personal data (e.g. names, e-mail addresses or similar).
      </p>
      {/* standard section (eRecht24 template wording) */}
      <h3>Storage period</h3>
      <p>
        Unless a more specific storage period has been stated in this privacy policy, your personal data will remain with us until the
        purpose for which it was processed no longer applies. If you assert a justified request for erasure or withdraw your consent to data
        processing, your data will be erased unless we have other legally permissible reasons for storing your personal data (e.g. retention
        periods under tax or commercial law); in the latter case, the data will be erased once these reasons no longer apply.
      </p>
      {/* standard section (eRecht24 template wording) */}
      <h3>General information on the legal bases for data processing on this website</h3>
      <p>
        If you have consented to data processing, we process your personal data on the basis of Art. 6 (1) (a) GDPR. If you have consented to
        the storage of cookies or to access to information on your terminal device (e.g. via device fingerprinting), the data processing is
        additionally based on § 25 (1) TDDDG. Consent can be withdrawn at any time. If your data is required for the performance of a
        contract or for the implementation of pre-contractual measures, we process your data on the basis of Art. 6 (1) (b) GDPR.
        Furthermore, we process your data where it is required to fulfil a legal obligation on the basis of Art. 6 (1) (c) GDPR. Data
        processing may also be carried out on the basis of our legitimate interest pursuant to Art. 6 (1) (f) GDPR. Information on the legal
        bases relevant in each individual case is provided in the following paragraphs of this privacy policy.
      </p>
      {/* standard section (eRecht24 template wording) */}
      <h3>Recipients of personal data</h3>
      <p>
        In the course of our business activities, we work together with various external bodies. In some cases, this also requires the
        transfer of personal data to these external bodies. We only pass on personal data to external bodies if this is necessary for the
        performance of a contract, if we are legally obliged to do so (e.g. disclosure of data to tax authorities), if we have a legitimate
        interest pursuant to Art. 6 (1) (f) GDPR in the disclosure, or if another legal basis permits the disclosure of data. When using
        processors, we only pass on our clients’ personal data on the basis of a valid data processing agreement.
      </p>
      {/* verbatim from the old site's policy */}
      <h3>Statutory data protection officer</h3>
      <p>We have appointed a data protection officer for our company.</p>
      <address>
        Dr. Ahlhoff GmbH
        <br />
        Steuerberatungsgesellschaft Treuhandgesellschaft
        <br />
        Mr Dahma
        <br />
        Kaiserdamm 31
        <br />
        14057 Berlin
        <br />
        Phone: <a href="tel:+49303069850">030 / 30 69 85 0</a>
        <br />
        E-mail: <a href="mailto:email@ahlhoff.de">email@ahlhoff.de</a>
      </address>
      <h3>Withdrawal of your consent to data processing</h3>
      <p>
        Some data processing operations are only possible with your express consent. You can withdraw consent you have already given at any
        time — for the settings of this website via the “Cookie settings” link in the footer. The lawfulness of the data processing carried
        out until the withdrawal remains unaffected by the withdrawal.
      </p>
      {/* verbatim from the old site's policy (capitals as there) */}
      <h3>Right to object to data collection in special cases and to direct marketing (Art. 21 GDPR)</h3>
      <p>
        IF THE DATA PROCESSING IS BASED ON ART. 6 (1) (E) OR (F) GDPR, YOU HAVE THE RIGHT TO OBJECT AT ANY TIME TO THE PROCESSING OF YOUR
        PERSONAL DATA ON GROUNDS RELATING TO YOUR PARTICULAR SITUATION; THIS ALSO APPLIES TO PROFILING BASED ON THESE PROVISIONS. THE
        RESPECTIVE LEGAL BASIS ON WHICH PROCESSING IS BASED CAN BE FOUND IN THIS PRIVACY POLICY. IF YOU OBJECT, WE WILL NO LONGER PROCESS
        YOUR PERSONAL DATA CONCERNED UNLESS WE CAN DEMONSTRATE COMPELLING LEGITIMATE GROUNDS FOR THE PROCESSING WHICH OVERRIDE YOUR
        INTERESTS, RIGHTS AND FREEDOMS, OR THE PROCESSING SERVES THE ESTABLISHMENT, EXERCISE OR DEFENCE OF LEGAL CLAIMS (OBJECTION PURSUANT TO
        ART. 21 (1) GDPR).
      </p>
      <p>
        IF YOUR PERSONAL DATA IS PROCESSED FOR THE PURPOSE OF DIRECT MARKETING, YOU HAVE THE RIGHT TO OBJECT AT ANY TIME TO THE PROCESSING
        OF PERSONAL DATA CONCERNING YOU FOR THE PURPOSE OF SUCH MARKETING; THIS ALSO APPLIES TO PROFILING INSOFAR AS IT IS RELATED TO SUCH
        DIRECT MARKETING. IF YOU OBJECT, YOUR PERSONAL DATA WILL SUBSEQUENTLY NO LONGER BE USED FOR THE PURPOSE OF DIRECT MARKETING
        (OBJECTION PURSUANT TO ART. 21 (2) GDPR).
      </p>
      <h3>Right to lodge a complaint with the competent supervisory authority</h3>
      <p>
        In the event of infringements of the GDPR, you have the right to lodge a complaint with a supervisory authority, in particular in the
        Member State of your habitual residence, your place of work or the place of the alleged infringement.
      </p>
      <h3>Right to data portability</h3>
      <p>
        You have the right to have data that we process automatically on the basis of your consent or in performance of a contract handed
        over to you or to a third party in a common, machine-readable format.
      </p>
      <h3>Access, rectification, erasure and restriction</h3>
      <p>
        Within the framework of the applicable statutory provisions, you have the right at any time to obtain information free of charge
        about your stored personal data, its origin and recipients and the purpose of the data processing and, where applicable, a right to
        rectification, erasure or restriction of the processing of this data. You can contact us at any time in this regard.
      </p>
      <h3>SSL or TLS encryption</h3>
      <p>
        For security reasons, this site uses SSL or TLS encryption. You can recognise an encrypted connection by the fact that the browser’s
        address bar begins with “https://” and a padlock symbol is displayed.
      </p>

      <h2 id="datenerfassung">4. Data collection on this website</h2>
      {/* standard section (eRecht24 template wording) */}
      <h3>Server log files</h3>
      <p>
        The provider of the pages automatically collects and stores information in so-called server log files, which your browser
        automatically transmits to us. These are: browser type and browser version, operating system used, referrer URL, host name of the
        accessing computer, time of the server request and IP address. This data is not merged with other data sources.
      </p>
      <p>
        This data is collected on the basis of Art. 6 (1) (f) GDPR. The website operator has a legitimate interest in the technically
        error-free presentation and optimisation of its website — for this purpose, the server log files must be recorded.
      </p>
      <h3>No tracking cookies, local settings</h3>
      <p>
        This website does not set any analytics, marketing or tracking cookies. Your choice in the cookie notice (“Accept all” / “Necessary
        only”) and any permission given for the map or the help centre are stored exclusively locally in your browser (local storage) so that
        we do not have to ask you again on every visit. This information is not transmitted to us or to third parties. You can reset it at any
        time via “Cookie settings” in the footer or delete it in your browser. The legal basis is § 25 (2) no. 2 TDDDG.
      </p>
      <h3>Enquiry form</h3>
      <p>
        The enquiry form does not send any data to a server: when you submit it, your e-mail program opens with a pre-filled message to us.
        We only receive your details (e.g. name, telephone number, e-mail address, matter) once you send this e-mail yourself. We process them
        to handle your enquiry and for follow-up questions (Art. 6 (1) (b) GDPR or Art. 6 (1) (f) GDPR) and erase them as soon as the purpose
        no longer applies and no statutory retention obligations preclude erasure.
      </p>
      <h3>Enquiries by e-mail or telephone</h3>
      <p>
        If you contact us by e-mail or telephone, your enquiry, including all personal data arising from it, will be stored and processed by
        us for the purpose of handling your request. We do not pass on this data without your consent.
      </p>

      <h2 id="plugins">5. Plugins and tools</h2>
      {/* eRecht24 template "Google Fonts (lokales Hosting)" + the font names; next/font serves the files from our own server */}
      <h3>Google Fonts (local hosting)</h3>
      <p>
        For the uniform display of fonts, this site uses so-called Google Fonts (Hanken Grotesk and Barlow Condensed), which are provided by
        Google. The Google Fonts are installed locally. No connection to Google servers is established in the process.
      </p>
      <p>
        Further information on Google Fonts can be found at{" "}
        <a href="https://developers.google.com/fonts/faq" target="_blank" rel="noopener noreferrer">
          https://developers.google.com/fonts/faq
        </a>{" "}
        and in Google’s privacy policy:{" "}
        <a href="https://policies.google.com/privacy?hl=de" target="_blank" rel="noopener noreferrer">
          https://policies.google.com/privacy?hl=de
        </a>
        .
      </p>
      <h3>Map (OpenFreeMap / OpenStreetMap)</h3>
      <p>
        On the home page and the contact page, you can display an interactive map. The map data is loaded from the OpenFreeMap service
        (tiles.openfreemap.org) on the basis of OpenStreetMap data. The provider is Hyperknot Software Kft., Hungary. The map is only loaded
        after you have permitted this in the cookie notice (“Accept all”) or directly on the map. In the process, your IP address is
        transmitted to OpenFreeMap’s servers. The legal basis is your consent (Art. 6 (1) (a) GDPR, § 25 (1) TDDDG), which you can withdraw
        at any time via “Cookie settings” in the footer.
      </p>
      <p>
        According to the provider, no cookies are set; by default, server logs do not contain IP addresses and are deleted after 7 days. The
        content delivery service Cloudflare (Cloudflare, Inc., USA) may be used for delivery; a transfer to the USA cannot be ruled out in
        this case. According to its own statements, Cloudflare relies on its certification under the EU-US Data Privacy Framework. Details
        can be found in OpenFreeMap’s privacy policy:{" "}
        <a href="https://openfreemap.org/privacy/" target="_blank" rel="noopener noreferrer">
          https://openfreemap.org/privacy/
        </a>
        .
      </p>
      {/* TODO (client / lawyer): name the provider of fragdeinekanzlei.de (company, address) and, if they process data for us, an AVV */}
      <h3>Help centre (fragdeinekanzlei.de)</h3>
      <p>
        On the “Help centre” page, we embed the client help centre of fragdeinekanzlei.de. The content is only loaded after you have
        permitted this in the cookie notice (“Accept all”) or directly on the page. In the process, your IP address is transmitted to the
        provider’s servers; the help centre is operated using the GitBook platform. The legal basis is your consent (Art. 6 (1) (a) GDPR,
        § 25 (1) TDDDG), which you can withdraw at any time via “Cookie settings” in the footer.
      </p>
      <p>
        The help centre includes a search function with an AI assistant. Please do not enter any personal data there — such as names, tax
        numbers, bank details or information about your specific case. The provider’s data protection provisions additionally apply to
        processing in the help centre.
      </p>
      <h3>Route planning and social networks</h3>
      <p>
        The “Plan route” button and the Facebook, LinkedIn and XING icons are simple links. No content from these providers is
        embedded; data is only transmitted when you click a link and open the respective provider’s page. The data protection provisions of
        the respective provider apply there.
      </p>
    </>
  );
}
