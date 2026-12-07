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

/** Everything a home's page can list, by group (labels in `amenities.*`, icons in config). */
export const amenityGroups = {
  inside: [
    'fitted-kitchen',
    'air-con',
    'central-heating',
    'fireplace',
    'double-glazing',
    'laundry',
    'washing-machine',
    'storage',
    'wifi',
    'linen',
    'furnished',
    'workspace',
  ],
  outside: [
    'pool',
    'garden',
    'terrace',
    'roof-terrace',
    'balcony',
    'sea-view',
    'barbecue',
    'outdoor-shower',
    'outdoor-dining',
    'sun-loungers',
  ],
  services: [
    'garage',
    'parking',
    'lift',
    'gated',
    'alarm',
    'guard',
    'concierge',
    'solar-water',
    'fibre',
    'water-tank',
  ],
} as const;
export type AmenityGroup = keyof typeof amenityGroups;
export const amenityGroupValues = Object.keys(amenityGroups) as AmenityGroup[];
export const amenityValues = Object.values(amenityGroups).flat();

/** What a gallery photo shows (captions in `rooms.*`). */
export const roomValues = [
  'facade',
  'entrance',
  'living-room',
  'kitchen',
  'dining',
  'bedroom',
  'bathroom',
  'terrace',
  'roof-terrace',
  'balcony',
  'courtyard',
  'pool',
  'garden',
  'view',
] as const;

/** Kinds of places listed near a home (labels in `places.*`). */
export const placeValues = [
  'beach',
  'medina',
  'school',
  'supermarket',
  'station',
  'airport',
  'park',
  'corniche',
  'golf',
  'tram',
] as const;

/** Floor plan levels (labels in `levels.*`); `apartment` is a flat on one level. */
export const levelValues = ['basement', 'ground', 'first', 'second', 'apartment', 'roof'] as const;

export type City = (typeof cityValues)[number];
export type Mode = (typeof modeValues)[number];
export type PropertyType = (typeof propertyTypeValues)[number];
export type Feature = (typeof featureValues)[number];
export type ListingStatus = (typeof listingStatusValues)[number];
export type Amenity = (typeof amenityValues)[number];
export type Room = (typeof roomValues)[number];
export type Place = (typeof placeValues)[number];
export type Level = (typeof levelValues)[number];
