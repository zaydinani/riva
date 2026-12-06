import { describe, expect, it } from 'vitest';
import {
  countActiveFilters,
  emptyListingQuery,
  listingQueryHref,
  parseListingQuery,
  parseWholeNumber,
  toggleValue,
} from '@/lib/data/listingQuery';

describe('listing query', () => {
  it('reads whole numbers written the usual ways', () => {
    expect(parseWholeNumber('1 650 000')).toBe(1_650_000);
    expect(parseWholeNumber('1,650,000')).toBe(1_650_000);
    expect(parseWholeNumber('1.650.000')).toBe(1_650_000);
    expect(parseWholeNumber('-5')).toBeUndefined();
    expect(parseWholeNumber('abc')).toBeUndefined();
    expect(parseWholeNumber(undefined)).toBeUndefined();
  });

  it('reads the URL leniently and drops what it does not know', () => {
    const query = parseListingQuery({
      mode: 'rent',
      city: 'atlantis',
      type: 'villa,castle,riad',
      features: ['pool', 'garden,helipad'],
      beds: '9',
      baths: '0',
      sort: 'cheapest',
      view: 'map',
      hideOffer: '1',
      page: '400',
    });
    expect(query).toMatchObject({
      mode: 'rent',
      city: undefined,
      types: ['villa', 'riad'],
      features: ['pool', 'garden'],
      beds: 5,
      baths: undefined,
      sort: 'newest',
      view: 'map',
      hideOffer: true,
      page: 50,
    });
  });

  it('swaps a reversed price or area range', () => {
    const query = parseListingQuery({
      minPrice: '900000',
      maxPrice: '100000',
      minArea: '300',
      maxArea: '80',
    });
    expect([query.minPrice, query.maxPrice, query.minArea, query.maxArea]).toEqual([
      100000, 900000, 80, 300,
    ]);
  });

  it('writes links with defaults left out, in a fixed order, with plain commas', () => {
    expect(listingQueryHref({})).toBe('/properties');
    expect(listingQueryHref({ ...emptyListingQuery, sort: 'newest', view: 'grid', page: 1 })).toBe(
      '/properties',
    );
    expect(
      listingQueryHref({
        page: 2,
        features: ['pool', 'garden'],
        city: 'tangier',
        mode: 'buy',
        hideOffer: true,
      }),
    ).toBe('/properties?mode=buy&city=tangier&features=pool,garden&hideOffer=1&page=2');
  });

  it('reads back what it writes', () => {
    const query = parseListingQuery({
      mode: 'buy',
      type: 'villa',
      minPrice: '2000000',
      beds: '3',
      listed: '30',
      sort: 'price-asc',
    });
    const href = listingQueryHref(query);
    const again = parseListingQuery(Object.fromEntries(new URLSearchParams(href.split('?')[1])));
    expect(again).toEqual(query);
  });

  it('counts the filters, not the offer, sort, view or page', () => {
    expect(countActiveFilters(emptyListingQuery)).toBe(0);
    const query = parseListingQuery({
      mode: 'buy',
      city: 'tangier',
      type: 'villa,riad',
      minPrice: '1',
      maxPrice: '2',
      features: 'pool',
      sort: 'largest',
      view: 'map',
      page: '3',
    });
    expect(countActiveFilters(query)).toBe(5);
  });

  it('toggles a value in a list', () => {
    expect(toggleValue(['pool'], 'garden')).toEqual(['pool', 'garden']);
    expect(toggleValue(['pool', 'garden'], 'pool')).toEqual(['garden']);
  });
});
