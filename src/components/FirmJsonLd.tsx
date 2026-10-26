import { FIRM_NAME, SITE_URL } from "@/lib/firm";
import { SOCIAL } from "@/lib/routes";

/**
 * Structured data for search engines (schema.org AccountingService = local business): name, address, phone, e-mail,
 * opening hours (Google profile, see lib/firm), social profiles. One copy in the root layout.
 */
const DATA = {
  "@context": "https://schema.org",
  "@type": "AccountingService",
  "@id": `${SITE_URL}/#firm`,
  name: FIRM_NAME,
  alternateName: "Dr. Ahlhoff GmbH",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/icon.svg`,
  image: `${SITE_URL}/og.jpg`,
  telephone: "+49 30 306985-0",
  email: "email@ahlhoff.de",
  foundingDate: "1981",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Kaiserdamm 31",
    postalCode: "14057",
    addressLocality: "Berlin",
    addressRegion: "Berlin",
    addressCountry: "DE",
  },
  areaServed: "DE",
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"], opens: "08:00", closes: "16:30" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Friday", opens: "08:00", closes: "16:00" },
  ],
  sameAs: [SOCIAL.facebook, SOCIAL.linkedin, SOCIAL.xing],
};

export default function FirmJsonLd() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(DATA) }} />;
}
