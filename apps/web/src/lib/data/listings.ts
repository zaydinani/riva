import { agencyNumbers } from '@/content/agency';
import { listings as demoListings } from '@/content/listings';
import {
  agencyNumbersSchema,
  listingSchema,
  type AgencyNumbers,
  type City,
  type Listing,
} from './schemas';

/*
 * The only way pages read listings. Today it reads the demo files in `src/content`; with
 * `DATA_SOURCE=api` it will call the backend instead, with the same return types.
 */

// Validated once: a mistake in the content files stops the build with a clear message.
const allListings: readonly Listing[] = listingSchema.array().parse(demoListings);
const numbers: AgencyNumbers = agencyNumbersSchema.parse(agencyNumbers);

export { listingHref, localize } from './listingText';

export async function getListings(): Promise<readonly Listing[]> {
  return allListings;
}

/** "Chosen this month": the featured homes for sale or rent, in content order. */
export async function getFeaturedListings(limit = 3): Promise<Listing[]> {
  return allListings
    .filter((listing) => listing.featured && listing.mode !== 'stay')
    .slice(0, limit);
}

/** The newest home for sale or rent ("Just listed"). */
export async function getNewestListing(): Promise<Listing | undefined> {
  return [...allListings]
    .filter((listing) => listing.mode !== 'stay')
    .sort((a, b) => b.listedAt.localeCompare(a.listedAt))[0];
}

/** One short stay per city, in the order given ("Stay in three cities"). */
export async function getStaysByCity(
  cities: readonly City[] = ['tangier', 'marrakech', 'casablanca'],
): Promise<Listing[]> {
  return cities.flatMap((city) => {
    const stay = allListings.find((listing) => listing.mode === 'stay' && listing.city === city);
    return stay ? [stay] : [];
  });
}

export async function getAgencyNumbers(): Promise<AgencyNumbers> {
  return numbers;
}
