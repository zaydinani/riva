/*
 * The fixed lists of the catalogue (cities, offers, types, features). Plain arrays without zod,
 * so client components (filters, map) can use them; `schemas.ts` builds its enums from them.
 */

export const cityValues = ['tangier', 'marrakech', 'casablanca'] as const;
export const modeValues = ['buy', 'rent', 'stay'] as const;
export const propertyTypeValues = ['apartment', 'villa', 'riad', 'penthouse', 'townhouse'] as const;
export const featureValues = [
  'sea-view',
  'pool',
  'garden',
  'terrace',
  'parking',
  'lift',
  'air-con',
  'furnished',
] as const;
export const listingStatusValues = [
  'available',
  'under-offer',
  'sold',
  'rented',
  'booked',
] as const;

export type City = (typeof cityValues)[number];
export type Mode = (typeof modeValues)[number];
export type PropertyType = (typeof propertyTypeValues)[number];
export type Feature = (typeof featureValues)[number];
export type ListingStatus = (typeof listingStatusValues)[number];
