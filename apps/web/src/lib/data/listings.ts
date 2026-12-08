import { advisors as demoAdvisors } from '@/content/advisors';
import { agencyNumbers } from '@/content/agency';
import { listingDetails as demoDetails } from '@/content/listingDetails';
import { listings as demoListings } from '@/content/listings';
import { daysBetween, todayInShop } from '@/lib/format/date';
import { listingPageSize, type ListingQuery } from './listingQuery';
import {
  advisorSchema,
  agencyNumbersSchema,
  listingDetailsSchema,
  listingSchema,
  type Advisor,
  type AgencyNumbers,
  type City,
  type Listing,
  type ListingDetails,
  type Mode,
} from './schemas';

/*
 * The only way pages read listings. Today it reads the demo files in `src/content`; with
 * `DATA_SOURCE=api` it will call the backend instead, with the same return types.
 */

// Validated once: a mistake in the content files stops the build with a clear message.
const allListings: readonly Listing[] = listingSchema.array().parse(demoListings);
const numbers: AgencyNumbers = agencyNumbersSchema.parse(agencyNumbers);
const allAdvisors: readonly Advisor[] = advisorSchema.array().parse(demoAdvisors);
const allDetails = new Map<string, ListingDetails>(
  allListings.map((listing) => {
    const raw = (demoDetails as Record<string, unknown>)[listing.id];
    if (!raw) throw new Error(`Listing ${listing.id} has no entry in content/listingDetails.ts`);
    const details = listingDetailsSchema.parse(raw);
    // Each offer needs its own figures: a sale its building facts, a rental its lease, a stay
    // its rules and fees.
    const needs = { buy: 'sale', rent: 'rent', stay: 'stay' } as const;
    if (!details[needs[listing.mode]]) {
      throw new Error(
        `Listing ${listing.id} (${listing.mode}) needs \`${needs[listing.mode]}\` details`,
      );
    }
    if (!allAdvisors.some((advisor) => advisor.name === listing.visit.advisor)) {
      throw new Error(`Listing ${listing.id}: unknown advisor ${listing.visit.advisor}`);
    }
    return [listing.id, details];
  }),
);

export { isNewListing, listingHref, listingTag, localize, photoTotal } from './listingText';

/** Everything a home's own page needs. */
export type ListingPage = { listing: Listing; details: ListingDetails; advisor: Advisor };

function pageOf(listing: Listing | undefined): ListingPage | undefined {
  if (!listing) return undefined;
  return {
    listing,
    details: allDetails.get(listing.id)!,
    advisor: allAdvisors.find((advisor) => advisor.name === listing.visit.advisor)!,
  };
}

/** A home by its slug, with its page content and advisor; `undefined` when there is none. */
export async function getListingPage(slug: string): Promise<ListingPage | undefined> {
  return pageOf(allListings.find((item) => item.slug === slug));
}

/** Same, by listing id (the forms send the id). */
export async function getListingPageById(id: string): Promise<ListingPage | undefined> {
  return pageOf(allListings.find((item) => item.id === id));
}

/** Every listing slug (static pages are built for each). */
export async function getListingSlugs(): Promise<string[]> {
  return allListings.map((listing) => listing.slug);
}

/**
 * Up to `limit` other homes with the same offer that a visitor can still get: same city and type
 * first, then same city, then the rest, newest first within each.
 */
export async function getSimilarListings(listing: Listing, limit = 3): Promise<Listing[]> {
  const score = (other: Listing) =>
    (other.city === listing.city ? 2 : 0) + (other.type === listing.type ? 1 : 0);
  return allListings
    .filter(
      (other) =>
        other.id !== listing.id &&
        other.mode === listing.mode &&
        searchableStatuses.has(other.status),
    )
    .sort((a, b) => score(b) - score(a) || b.listedAt.localeCompare(a.listedAt))
    .slice(0, limit);
}

export async function getListings(): Promise<readonly Listing[]> {
  return allListings;
}

/** "Chosen this month": the featured homes for sale or rent, in content order. */
export async function getFeaturedListings(limit = 3): Promise<Listing[]> {
  return allListings
    .filter((listing) => listing.featured && listing.mode !== 'stay')
    .slice(0, limit);
}

/**
 * Homes a visitor can still get in one city ("Homes in Tangier"): featured first, then newest.
 * `total` counts every such home, for the "See all" link.
 */
export async function getCityListings(
  city: City,
  limit = 3,
): Promise<{ items: Listing[]; total: number }> {
  const homes = allListings
    .filter((listing) => listing.city === city && searchableStatuses.has(listing.status))
    .sort((a, b) => Number(b.featured) - Number(a.featured) || byNewest(a, b));
  return { items: homes.slice(0, limit), total: homes.length };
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

/** The whole team, in content order (About page). */
export async function getAdvisors(): Promise<readonly Advisor[]> {
  return allAdvisors;
}

const roleOrder: Record<Advisor['role'], number> = { sales: 0, rentals: 1, stays: 2 };

/** The advisors who work in a city: sales first, then rentals, then stays. */
export async function getCityAdvisors(city: City): Promise<Advisor[]> {
  return allAdvisors
    .filter((advisor) => advisor.cities.includes(city))
    .sort((a, b) => roleOrder[a.role] - roleOrder[b.role]);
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
