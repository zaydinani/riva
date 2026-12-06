import {
  cityValues,
  featureValues,
  modeValues,
  propertyTypeValues,
  type City,
  type Feature,
  type Mode,
  type PropertyType,
} from './vocabulary';

/*
 * The Properties page's filters, read from and written to the URL. No zod here: the filter form
 * runs in the browser too. Unknown or broken values are dropped, never an error, because the URL
 * can be typed or shared by anyone.
 */

export const listingSortValues = ['newest', 'price-asc', 'price-desc', 'largest'] as const;
export type ListingSort = (typeof listingSortValues)[number];

export const listedWithinValues = [7, 30] as const;
export type ListedWithin = (typeof listedWithinValues)[number];

export const listingViewValues = ['grid', 'map'] as const;
export type ListingView = (typeof listingViewValues)[number];

/** Homes shown per "page"; "Show more homes" adds this many. */
export const listingPageSize = 10;

export type ListingQuery = {
  mode?: Mode;
  city?: City;
  types: PropertyType[];
  minPrice?: number;
  maxPrice?: number;
  /** At least this many bedrooms / bathrooms. */
  beds?: number;
  baths?: number;
  minArea?: number;
  maxArea?: number;
  features: Feature[];
  listed?: ListedWithin;
  hideOffer: boolean;
  sort: ListingSort;
  view: ListingView;
  /** How many pages are shown (1 = the first 10 homes). */
  page: number;
};

export const emptyListingQuery: ListingQuery = {
  types: [],
  features: [],
  hideOffer: false,
  sort: 'newest',
  view: 'grid',
  page: 1,
};

export type RawSearchParams = Record<string, string | string[] | undefined>;

/** URL parameter names, also the `name` of each filter input. */
export const listingParams = {
  mode: 'mode',
  city: 'city',
  types: 'type',
  minPrice: 'minPrice',
  maxPrice: 'maxPrice',
  beds: 'beds',
  baths: 'baths',
  minArea: 'minArea',
  maxArea: 'maxArea',
  features: 'features',
  listed: 'listed',
  hideOffer: 'hideOffer',
  sort: 'sort',
  view: 'view',
  page: 'page',
} as const satisfies Record<keyof ListingQuery, string>;

/** Most bedrooms / bathrooms offered as a filter step ("5+", "3+"). */
export const maxBedsStep = 5;
export const maxBathsStep = 3;

function values(raw: string | string[] | undefined): string[] {
  const list = Array.isArray(raw) ? raw : raw === undefined ? [] : [raw];
  return list
    .flatMap((value) => value.split(','))
    .map((value) => value.trim())
    .filter(Boolean);
}

function first(raw: string | string[] | undefined): string | undefined {
  return values(raw)[0];
}

function oneOf<T extends string | number>(
  allowed: readonly T[],
  raw: string | undefined,
): T | undefined {
  return allowed.find((value) => String(value) === raw);
}

function manyOf<T extends string>(allowed: readonly T[], raw: string | string[] | undefined): T[] {
  const picked = new Set(values(raw));
  return allowed.filter((value) => picked.has(value));
}

/** A whole number >= 0 from a URL or a typed field ("1 650 000", "1,650,000" and "1.650.000" too). */
export function parseWholeNumber(raw: string | undefined): number | undefined {
  if (raw === undefined) return undefined;
  const digits = raw.replace(/[\s\u00a0\u202f,.']/g, '');
  if (!/^\d{1,10}$/.test(digits)) return undefined;
  return Number(digits);
}

function step(raw: string | undefined, max: number): number | undefined {
  const value = parseWholeNumber(raw);
  return value !== undefined && value >= 1 ? Math.min(value, max) : undefined;
}

/** Reads the filters from the URL. */
export function parseListingQuery(params: RawSearchParams): ListingQuery {
  const query: ListingQuery = {
    mode: oneOf(modeValues, first(params[listingParams.mode])),
    city: oneOf(cityValues, first(params[listingParams.city])),
    types: manyOf(propertyTypeValues, params[listingParams.types]),
    minPrice: parseWholeNumber(first(params[listingParams.minPrice])),
    maxPrice: parseWholeNumber(first(params[listingParams.maxPrice])),
    beds: step(first(params[listingParams.beds]), maxBedsStep),
    baths: step(first(params[listingParams.baths]), maxBathsStep),
    minArea: parseWholeNumber(first(params[listingParams.minArea])),
    maxArea: parseWholeNumber(first(params[listingParams.maxArea])),
    features: manyOf(featureValues, params[listingParams.features]),
    listed: oneOf(listedWithinValues, first(params[listingParams.listed])),
    hideOffer: ['1', 'true', 'on'].includes(first(params[listingParams.hideOffer]) ?? ''),
    sort: oneOf(listingSortValues, first(params[listingParams.sort])) ?? 'newest',
    view: oneOf(listingViewValues, first(params[listingParams.view])) ?? 'grid',
    page: Math.min(step(first(params[listingParams.page]), 50) ?? 1, 50),
  };
  // A reversed range is read the way it was meant.
  if (
    query.minPrice !== undefined &&
    query.maxPrice !== undefined &&
    query.minPrice > query.maxPrice
  ) {
    [query.minPrice, query.maxPrice] = [query.maxPrice, query.minPrice];
  }
  if (query.minArea !== undefined && query.maxArea !== undefined && query.minArea > query.maxArea) {
    [query.minArea, query.maxArea] = [query.maxArea, query.minArea];
  }
  return query;
}

/** The URL parameters for a query: defaults left out, always in the same order. */
export function listingSearchParams(query: Partial<ListingQuery>): URLSearchParams {
  const full = { ...emptyListingQuery, ...query };
  const params = new URLSearchParams();
  const set = (key: keyof ListingQuery, value: string | number | undefined) => {
    if (value !== undefined && value !== '') params.set(listingParams[key], String(value));
  };
  set('mode', full.mode);
  set('city', full.city);
  if (full.types.length) set('types', full.types.join(','));
  set('minPrice', full.minPrice);
  set('maxPrice', full.maxPrice);
  set('beds', full.beds);
  set('baths', full.baths);
  set('minArea', full.minArea);
  set('maxArea', full.maxArea);
  if (full.features.length) set('features', full.features.join(','));
  set('listed', full.listed);
  if (full.hideOffer) set('hideOffer', 1);
  if (full.sort !== 'newest') set('sort', full.sort);
  if (full.view !== 'grid') set('view', full.view);
  if (full.page > 1) set('page', full.page);
  return params;
}

export const propertiesPath = '/properties';

/** Link to the Properties page with these filters. */
export function listingQueryHref(query: Partial<ListingQuery>): string {
  // Commas are allowed in a query string: "features=pool,garden" reads better than "%2C".
  const search = listingSearchParams(query).toString().replace(/%2C/gi, ',');
  return search ? `${propertiesPath}?${search}` : propertiesPath;
}

/** Filters the visitor chose, apart from the offer (tabs), sort, view and page. */
export function countActiveFilters(query: ListingQuery): number {
  return (
    (query.city ? 1 : 0) +
    query.types.length +
    (query.minPrice !== undefined || query.maxPrice !== undefined ? 1 : 0) +
    (query.beds ? 1 : 0) +
    (query.baths ? 1 : 0) +
    (query.minArea !== undefined || query.maxArea !== undefined ? 1 : 0) +
    query.features.length +
    (query.listed ? 1 : 0) +
    (query.hideOffer ? 1 : 0)
  );
}

/** Toggles one value in a list (types, features). */
export function toggleValue<T>(list: readonly T[], value: T): T[] {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
}
