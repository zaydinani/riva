import { z } from 'zod';
import { routing, type Locale } from '@/i18n/routing';
import {
  cityValues,
  featureValues,
  listingStatusValues,
  modeValues,
  propertyTypeValues,
} from './vocabulary';

export type { City, Feature, ListingStatus, Mode, PropertyType } from './vocabulary';

/** One text in every language of the site. */
export const localizedSchema = z.object(
  Object.fromEntries(routing.locales.map((locale) => [locale, z.string().min(1)])) as Record<
    Locale,
    z.ZodString
  >,
);
export type Localized = z.infer<typeof localizedSchema>;

export const citySchema = z.enum(cityValues);
export const modeSchema = z.enum(modeValues);
export const propertyTypeSchema = z.enum(propertyTypeValues);
/** Features shown on cards and used by the filters (icons and labels in `features.*`). */
export const featureSchema = z.enum(featureValues);

export const listingStatusSchema = z.enum(listingStatusValues);

/**
 * A home on the site. Prices are whole dirhams: the sale price, the rent per month or the
 * price per night, depending on `mode`. `null` = price on request.
 */
export const listingSchema = z
  .object({
    id: z.string().min(1),
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    ref: z.string().regex(/^RV-[A-Z]{3}-\d{4}$/),
    city: citySchema,
    mode: modeSchema,
    type: propertyTypeSchema,
    status: listingStatusSchema,
    price: z.number().int().positive().nullable(),
    bedrooms: z.number().int().min(0),
    bathrooms: z.number().int().min(0),
    /** Living area in m². */
    area: z.number().int().positive(),
    /** Short stays only: how many people can sleep there. */
    guests: z.number().int().positive().optional(),
    title: localizedSchema,
    photo: z.object({ alt: localizedSchema, caption: localizedSchema }),
    /** Outside space ("Pool, 900 m² garden"), shown in the facts. */
    outside: localizedSchema.optional(),
    /** Plot size in m² (houses with land around them). */
    plot: z.number().int().positive().optional(),
    features: z.array(featureSchema).default([]),
    photoCount: z.number().int().positive(),
    hasVideo: z.boolean().default(false),
    /** Who from the agency visited and measured the home, and when. */
    visit: z.object({ advisor: z.string().min(1), date: z.iso.date() }),
    /** Approximate position (never the exact address), for the map. Inside Morocco's north. */
    location: z.object({
      lat: z.number().min(27).max(36),
      lng: z.number().min(-14).max(-1),
    }),
    /** One short highlight for cards ("Wi-Fi", "Pool"). */
    highlight: localizedSchema.optional(),
    /** Names of the floor plans drawn by the agency, in order. */
    floorPlans: z.array(localizedSchema).default([]),
    /** Shown in "Chosen this month" on the home page. */
    featured: z.boolean().default(false),
    /** ISO date the home went online. */
    listedAt: z.iso.date(),
    /** Invented demo content, to be replaced before going live. */
    placeholder: z.boolean().default(false),
  })
  .refine((listing) => listing.mode !== 'stay' || listing.guests !== undefined, {
    message: 'Short stays need `guests`',
    path: ['guests'],
  });

export type Listing = z.infer<typeof listingSchema>;

/** The agency's numbers shown on the home page (template values until the owner sends them). */
export const agencyNumbersSchema = z.object({
  placeholder: z.boolean(),
  founded: z.number().int(),
  homesListed: z.number().int().nonnegative(),
  cities: z.number().int().positive(),
  stayConfirmHours: z.number().int().positive(),
  viewingDaysPerWeek: z.number().int().min(1).max(7),
  languages: z.number().int().positive(),
  advisorsOnWhatsApp: z.number().int().positive(),
  offers: z.object({
    buy: z.number().int().nonnegative(),
    rent: z.number().int().nonnegative(),
    stay: z.number().int().nonnegative(),
  }),
});
export type AgencyNumbers = z.infer<typeof agencyNumbersSchema>;
