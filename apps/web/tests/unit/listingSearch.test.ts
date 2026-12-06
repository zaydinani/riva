import { describe, expect, it } from 'vitest';
import { emptyListingQuery, type ListingQuery } from '@/lib/data/listingQuery';
import { getListings, matchesListing, searchListings } from '@/lib/data/listings';

const today = '2026-12-06';
const search = (query: Partial<ListingQuery>) =>
  searchListings({ ...emptyListingQuery, ...query }, today);

describe('listing search', () => {
  it('counts every offer with the other filters applied', async () => {
    const all = await search({});
    expect(all.total).toBe(12);
    expect(all.counts).toEqual({ all: 12, buy: 5, rent: 3, stay: 4 });

    const tangier = await search({ city: 'tangier', mode: 'buy' });
    expect(tangier.total).toBe(2);
    expect(tangier.counts).toEqual({ all: 5, buy: 2, rent: 2, stay: 1 });
  });

  it('sorts by price, cheapest first', async () => {
    const result = await search({ mode: 'buy', sort: 'price-asc' });
    expect(result.items.map((listing) => listing.ref)).toEqual([
      'RV-CAS-0388',
      'RV-MRK-0451',
      'RV-TNG-0478',
      'RV-MRK-0420',
      'RV-TNG-0142',
    ]);
  });

  it('shows ten homes a page and every match for the map', async () => {
    const first = await search({});
    expect(first.items).toHaveLength(10);
    expect(first.matches).toHaveLength(12);
    expect((await search({ page: 2 })).items).toHaveLength(12);
  });

  it('keeps the price histogram free of the price filter', async () => {
    const result = await search({ maxPrice: 1000 });
    expect(result.total).toBe(2);
    expect(result.prices).toHaveLength(12);
  });

  it('hides homes under offer on request and keeps newly listed ones', async () => {
    expect((await search({ hideOffer: true })).total).toBe(10);
    const recent = await search({ listed: 7 });
    const refs = recent.items.map((listing) => listing.ref);
    expect(refs).toContain('RV-TNG-0478');
    expect(refs).not.toContain('RV-TNG-0142');
  });

  it('never lists sold homes, and a price on request never matches a price range', async () => {
    const [home] = await getListings();
    expect(home).toBeDefined();
    if (!home) return;
    expect(matchesListing({ ...home, status: 'sold' }, emptyListingQuery, today)).toBe(false);
    expect(matchesListing({ ...home, price: null }, emptyListingQuery, today)).toBe(true);
    expect(
      matchesListing(
        { ...home, price: null },
        { ...emptyListingQuery, maxPrice: 10_000_000 },
        today,
      ),
    ).toBe(false);
  });
});
