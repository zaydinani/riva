import { describe, expect, it } from 'vitest';
import {
  getAgencyNumbers,
  getFeaturedListings,
  getListingPage,
  getListingPageById,
  getListings,
  getListingSlugs,
  getNewestListing,
  getSimilarListings,
  getStaysByCity,
  listingHref,
  localize,
} from '@/lib/data/listings';

describe('listings data', () => {
  it('validates the demo content and keeps it flagged as placeholder', async () => {
    const listings = await getListings();
    expect(listings.length).toBeGreaterThan(0);
    expect(listings.every((listing) => listing.placeholder)).toBe(true);
    expect((await getAgencyNumbers()).placeholder).toBe(true);
  });

  it('features homes for sale or rent only, in content order', async () => {
    const featured = await getFeaturedListings(3);
    expect(featured).toHaveLength(3);
    expect(featured.every((listing) => listing.featured && listing.mode !== 'stay')).toBe(true);
    expect(await getFeaturedListings(1)).toHaveLength(1);
  });

  it('picks the newest home that is not a short stay', async () => {
    const newest = await getNewestListing();
    const others = (await getListings()).filter((listing) => listing.mode !== 'stay');
    expect(newest?.mode).not.toBe('stay');
    expect(others.every((listing) => listing.listedAt <= newest!.listedAt)).toBe(true);
  });

  it('gives one short stay per city, in the order asked', async () => {
    const stays = await getStaysByCity(['casablanca', 'tangier']);
    expect(stays.map((stay) => stay.city)).toEqual(['casablanca', 'tangier']);
    expect(stays.every((stay) => stay.mode === 'stay' && stay.guests)).toBe(true);
  });

  it('localizes texts and builds listing paths', () => {
    expect(localize({ en: 'Villa', fr: 'Villa FR', ar: 'فيلا' }, 'fr')).toBe('Villa FR');
    expect(listingHref({ slug: 'beach-apartment-tangier' })).toBe(
      '/properties/beach-apartment-tangier',
    );
  });

  it('gives every home its page, its figures and its advisor', async () => {
    const slugs = await getListingSlugs();
    expect(slugs).toHaveLength((await getListings()).length);
    for (const slug of slugs) {
      const page = await getListingPage(slug);
      expect(page?.listing.slug).toBe(slug);
      const needs = { buy: 'sale', rent: 'rent', stay: 'stay' } as const;
      expect(page?.details[needs[page.listing.mode]]).toBeDefined();
      expect(page?.advisor.name).toBe(page?.listing.visit.advisor);
      expect((await getListingPageById(page!.listing.id))?.listing.slug).toBe(slug);
    }
    expect(await getListingPage('nope')).toBeUndefined();
  });

  it('suggests other homes with the same offer, same city first', async () => {
    const page = await getListingPage('villa-pool-strait-view-tangier');
    const similar = await getSimilarListings(page!.listing);
    expect(similar.length).toBeGreaterThan(0);
    expect(similar.length).toBeLessThanOrEqual(3);
    expect(similar.every((other) => other.mode === 'buy' && other.id !== page!.listing.id)).toBe(
      true,
    );
    expect(similar.every((other) => !['sold', 'rented'].includes(other.status))).toBe(true);
    expect(similar[0]!.city).toBe('tangier');
  });
});
