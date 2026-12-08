import { brand } from '@/brand.config';

/**
 * JSON-LD for the home page: the agency (RealEstateAgent, one per office city) and the
 * website. Contact details come from brand.config (placeholders until the owner sends them).
 */
export function homeJsonLd({
  url,
  description,
  cityNames,
}: {
  url: string;
  description: string;
  /** Office cities in the page's language, same order as `brand.contact.offices`. */
  cityNames: string[];
}) {
  const { identity, contact } = brand;
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'RealEstateAgent',
      name: identity.name,
      legalName: identity.legalName,
      url,
      description,
      telephone: contact.phone,
      email: contact.email,
      areaServed: cityNames,
      address: contact.offices.map((office, index) => ({
        '@type': 'PostalAddress',
        streetAddress: office.street,
        postalCode: office.postalCode,
        addressLocality: cityNames[index],
        addressCountry: 'MA',
      })),
      sameAs: Object.values(contact.social),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: identity.name,
      url,
    },
  ];
}

/** FAQPage for the FAQ: every question with its answer, in the page's language. */
export function faqJsonLd(items: readonly { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

/** Safe <script type="application/ld+json"> content (no closing tag can slip in). */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
