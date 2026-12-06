import { agencyNumbers } from '@/content/agency';
import { listings as demoListings } from '@/content/listings';
import { daysBetween, todayInShop } from '@/lib/format/date';
import { listingPageSize, type ListingQuery } from './listingQuery';
import {
  agencyNumbersSchema,
  listingSchema,
  type AgencyNumbers,
  type City,
  type Listing,
  type Mode,
} from './schemas';

/*
 * The only way pages read listings. Today it reads the demo files in `src/content`; with
 * `DATA_SOURCE=api` it will call the backend instead, with the same return types.
 */

// Validated once: a mistake in the content files stops the build with a clear message.
const allListings: readonly Listing[] = listingSchema.array().parse(demoListings);
const numbers: AgencyNumbers = agencyNumbersSchema.parse(agencyNumbers);

export { isNewListing, listingHref, listingTag, localize } from './listingText';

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

/* ------------------------------------------------------------------ Properties page search */

/** Sold and rented homes stay on their own page (shown honestly) but leave the search. */
const searchableStatuses = new Set<Listing['status']>(['available', 'under-offer', 'booked']);

type MatchOptions = {
  /** Leave one filter out: the offer (for the tab counts) or the price (for the histogram). */
  ignore?: 'mode' | 'price';
};

/** Does this home pass every filter of the query? `today` is `YYYY-MM-DD` in the shop's zone. */
export function matchesListing(
  listing: Listing,
  query: ListingQuery,
  today: string,
  { ignore }: MatchOptions = {},
): boolean {
  if (!searchableStatuses.has(listing.status)) return false;
  if (ignore !== 'mode' && query.mode && listing.mode !== query.mode) return false;
  if (query.city && listing.city !== query.city) return false;
  if (query.types.length && !query.types.includes(listing.type)) return false;
  if (ignore !== 'price' && (query.minPrice !== undefined || query.maxPrice !== undefined)) {
    // "Price on request" never matches a price range.
    if (listing.price === null) return false;
    if (query.minPrice !== undefined && listing.price < query.minPrice) return false;
    if (query.maxPrice !== undefined && listing.price > query.maxPrice) return false;
  }
  if (query.beds && listing.bedrooms < query.beds) return false;
  if (query.baths && listing.bathrooms < query.baths) return false;
  if (query.minArea !== undefined && listing.area < query.minArea) return false;
  if (query.maxArea !== undefined && listing.area > query.maxArea) return false;
  if (!query.features.every((feature) => listing.features.includes(feature))) return false;
  if (query.listed) {
    const age = daysBetween(listing.listedAt, today);
    if (age < 0 || age >= query.listed) return false;
  }
  if (query.hideOffer && listing.status === 'under-offer') return false;
  return true;
}

const byNewest = (a: Listing, b: Listing) =>
  b.listedAt.localeCompare(a.listedAt) || a.ref.localeCompare(b.ref);

/** Prices on request go last whichever way prices are sorted. */
function byPrice(direction: 1 | -1) {
  return (a: Listing, b: Listing) => {
    if (a.price === null || b.price === null) {
      return a.price === b.price ? byNewest(a, b) : a.price === null ? 1 : -1;
    }
    return (a.price - b.price) * direction || byNewest(a, b);
  };
}

const sorters: Record<ListingQuery['sort'], (a: Listing, b: Listing) => number> = {
  newest: byNewest,
  'price-asc': byPrice(1),
  'price-desc': byPrice(-1),
  largest: (a, b) => b.area - a.area || byNewest(a, b),
};

export type ListingSearchResult = {
  /** The homes shown: the first `page × 10` matches, sorted. */
  items: Listing[];
  /** Every match, sorted (the map shows them all). */
  matches: Listing[];
  /** Every match. */
  total: number;
  /** Matches per offer tab, with the other filters applied. */
  counts: Record<'all' | Mode, number>;
  /** Prices of the homes the other filters keep (for the price histogram), whole dirhams. */
  prices: number[];
  /** `YYYY-MM-DD` the search ran on, in the shop's zone (for "New" tags). */
  today: string;
};

export async function searchListings(
  query: ListingQuery,
  today: string = todayInShop(),
): Promise<ListingSearchResult> {
  const matches = allListings
    .filter((listing) => matchesListing(listing, query, today))
    .sort(sorters[query.sort]);
  const anyOffer = allListings.filter((listing) =>
    matchesListing(listing, query, today, { ignore: 'mode' }),
  );
  const counts = {
    all: anyOffer.length,
    buy: anyOffer.filter((listing) => listing.mode === 'buy').length,
    rent: anyOffer.filter((listing) => listing.mode === 'rent').length,
    stay: anyOffer.filter((listing) => listing.mode === 'stay').length,
  };
  const prices = allListings
    .filter((listing) => matchesListing(listing, query, today, { ignore: 'price' }))
    .flatMap((listing) => (listing.price === null ? [] : [listing.price]));
  return {
    items: matches.slice(0, query.page * listingPageSize),
    matches,
    total: matches.length,
    counts,
    prices,
    today,
  };
}
