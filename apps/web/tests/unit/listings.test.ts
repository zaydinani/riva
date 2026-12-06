import { describe, expect, it } from 'vitest';
import {
  getAgencyNumbers,
  getFeaturedListings,
  getListings,
  getNewestListing,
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
});
