/**
 * The legal documents: URL slug, message key (`legalPage.docs.<key>`) and section keys in order.
 * Same order as the footer's legal links.
 */
export const legalDocs = [
  {
    slug: 'privacy',
    key: 'privacy',
    sections: ['who', 'data', 'use', 'keep', 'share', 'rights', 'contact'],
  },
  {
    slug: 'terms',
    key: 'terms',
    sections: ['site', 'listings', 'prices', 'ip', 'liability', 'law'],
  },
  {
    slug: 'stay-terms',
    key: 'stayTerms',
    sections: ['booking', 'payment', 'arrival', 'rules', 'cancel', 'damage'],
  },
  { slug: 'cookies', key: 'cookies', sections: ['what', 'ours', 'choice', 'change'] },
  { slug: 'accessibility', key: 'accessibility', sections: ['aim', 'status', 'known', 'contact'] },
  { slug: 'notice', key: 'notice', sections: ['publisher', 'registration', 'host', 'ip'] },
] as const;

export type LegalDoc = (typeof legalDocs)[number];
export type LegalSlug = LegalDoc['slug'];

export function findLegalDoc(slug: string): LegalDoc | undefined {
  return legalDocs.find((doc) => doc.slug === slug);
}
