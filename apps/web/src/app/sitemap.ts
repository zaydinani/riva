import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { getListings, listingHref } from '@/lib/data/listings';
import { legalDocs } from '@/config/legal';
import { cityValues } from '@/lib/data/vocabulary';
import { alternatesFor } from '@/lib/seo/alternates';

/** Pages that exist today; each new page adds its path here when it is built. */
const paths = [
  '/',
  '/properties',
  '/find-a-home',
  '/list-your-property',
  '/about',
  '/contact',
  '/faq',
  ...cityValues.map((city) => `/cities/${city}`),
  ...legalDocs.map((doc) => `/legal/${doc.slug}`),
  '/legal/data-request',
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Sold and rented homes keep their page (noindex) but leave the sitemap.
  const homes = (await getListings()).filter(
    (listing) => listing.status !== 'sold' && listing.status !== 'rented',
  );
  const entries = [
    ...paths.map((path) => ({ path, lastModified: undefined, priority: 1 })),
    ...homes.map((listing) => ({
      path: listingHref(listing),
      lastModified: listing.listedAt,
      priority: 0.8,
    })),
  ];
  return entries.flatMap(({ path, lastModified, priority }) =>
    routing.locales.map((locale) => {
      const { canonical, languages } = alternatesFor(path, locale);
      return {
        url: canonical,
        alternates: { languages },
        changeFrequency: 'weekly' as const,
        priority,
        ...(lastModified && { lastModified }),
      };
    }),
  );
}
