import { z } from 'zod';
import { contentLocales, type Locale } from '@/i18n/routing';
import {
  amenityValues,
  cityValues,
  featureValues,
  levelValues,
  listingStatusValues,
  modeValues,
  placeValues,
  propertyTypeValues,
  roomValues,
  type Amenity,
} from './vocabulary';

export type {
  Amenity,
  City,
  Feature,
  Level,
  ListingStatus,
  Mode,
  Place,
  PropertyType,
  Room,
} from './vocabulary';

/** One text in every language of the site. */
export const localizedSchema = z.object(
  Object.fromEntries(contentLocales.map((locale) => [locale, z.string().min(1)])) as Record<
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
export const amenitySchema = z.enum(amenityValues as [Amenity, ...Amenity[]]);
export const roomSchema = z.enum(roomValues);
export const placeSchema = z.enum(placeValues);
export const levelSchema = z.enum(levelValues);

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
    /** The other photos, after `photo`, by what they show (captions come from `rooms.*`). */
    gallery: z.array(roomSchema).min(4),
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
    /** Floor plans drawn by the agency, in order: level and its area in m². */
    floorPlans: z
      .array(z.object({ level: levelSchema, area: z.number().int().positive() }))
      .default([]),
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

const timeSchema = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/);

/** Everything a home's own page shows beyond its card. One per listing, keyed by listing id. */
export const listingDetailsSchema = z.object({
  /** Paragraphs of "About this home". */
  description: z.array(localizedSchema).min(1).max(4),
  /** Amenities listed under Features / What's included, each with an optional detail line. */
  amenities: z.array(z.object({ id: amenitySchema, note: localizedSchema.optional() })).min(3),
  /** Places near the home, by car or on foot; `name` when it has a proper name. */
  nearby: z
    .array(
      z.object({
        place: placeSchema,
        name: localizedSchema.optional(),
        km: z.number().positive().max(100).optional(),
        minutes: z.number().int().positive().max(120),
        by: z.enum(['drive', 'walk']),
      }),
    )
    .min(2)
    .max(8),
  /** Sales: year built and number of floors. */
  sale: z
    .object({
      yearBuilt: z.number().int().min(1800).max(2100).optional(),
      floors: z.number().int().positive().optional(),
    })
    .optional(),
  /** Long-term rentals. `charges` per month in MAD (0 = included). */
  rent: z
    .object({
      depositMonths: z.number().int().min(0).max(6),
      charges: z.number().int().min(0),
      minLeaseMonths: z.number().int().positive(),
      availableFrom: z.iso.date(),
    })
    .optional(),
  /** Short stays: rules, fees and the nights already booked. */
  stay: z
    .object({
      minNights: z.number().int().positive(),
      cleaningFee: z.number().int().min(0),
      deposit: z.number().int().min(0),
      checkIn: timeSchema,
      checkOut: timeSchema,
      pets: z.enum(['no', 'on-request', 'yes']),
      smoking: z.enum(['no', 'outside']),
      parties: z.boolean(),
      /** Whether the pool (if any) is the guests' own or shared with neighbours. */
      pool: z.enum(['private', 'shared']).optional(),
      children: z.boolean(),
      bookedNights: z.array(z.iso.date()).default([]),
    })
    .optional(),
});
export type ListingDetails = z.infer<typeof listingDetailsSchema>;

/** A team member who visits homes and answers visitors. */
export const advisorSchema = z.object({
  /** First name, as used in `visit.advisor`. */
  name: z.string().min(1),
  fullName: z.string().min(1),
  role: z.enum(['sales', 'rentals', 'stays']),
  /** Cities they work in; each city has one sales advisor. */
  cities: z.array(citySchema).min(1),
  languages: z.array(z.enum(['ar', 'fr', 'en', 'es'])).min(1),
  /** Usual WhatsApp reply time, in minutes. */
  replyMinutes: z.number().int().positive(),
  placeholder: z.boolean().default(false),
});
export type Advisor = z.infer<typeof advisorSchema>;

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

/** "List your property": hero numbers and the fee per offer (template values until the owner sends them). */
export const ownerTermsSchema = z.object({
  placeholder: z.boolean(),
  numbers: z.object({
    homesSoldOrLet: z.number().int().nonnegative(),
    daysToSell: z.number().int().positive(),
    /** Percentage of owners who list with the agency again. */
    ownersWhoReturn: z.number().min(0).max(100),
    valuationHours: z.number().int().positive(),
  }),
  fees: z.object({
    sell: z.object({ percent: z.number().positive().max(100) }),
    rent: z.object({ months: z.number().positive() }),
    stay: z.object({ percent: z.number().positive().max(100) }),
  }),
});
export type OwnerTerms = z.infer<typeof ownerTermsSchema>;

/** What a city page says it is good for; each key has an icon and a text per city. */
export const cityReasonValues = [
  'sea',
  'commute',
  'value',
  'sun',
  'history',
  'stays',
  'work',
  'schools',
] as const;
export type CityReason = (typeof cityReasonValues)[number];

const minutes = z
  .number()
  .int()
  .positive()
  .max(24 * 60);

export const cityFactsSchema = z.object({
  placeholder: z.boolean(),
  numbers: z.object({
    homesListed: z.number().int().nonnegative(),
    /** Average asking price per m² for sale, whole dirhams. */
    pricePerSquareMetre: z.number().int().positive(),
    /** Average monthly rent, whole dirhams. */
    averageRent: z.number().int().positive(),
    /** Lowest nightly price of a short stay, whole dirhams. */
    staysFrom: z.number().int().positive(),
  }),
  /** Three reasons, in the order shown. */
  goodFor: z
    .array(z.enum(cityReasonValues))
    .length(3)
    .refine((keys) => new Set(keys).size === keys.length, 'Each reason once'),
  /** Minutes by the fastest usual way: train to the next big city, airport, the sea. */
  travel: z.object({ train: minutes, airport: minutes, coast: minutes }),
});
export type CityFacts = z.infer<typeof cityFactsSchema>;

/** Events of the About timeline; each key has a title and a text in the messages. */
export const timelineEventValues = [
  'opened',
  'marrakech',
  'stays',
  'casablanca',
  'online',
] as const;

export const aboutContentSchema = z.object({
  placeholder: z.boolean(),
  /** Oldest first; years never go backwards and each event appears once. */
  timeline: z
    .array(
      z.object({ year: z.number().int().min(1900).max(2100), key: z.enum(timelineEventValues) }),
    )
    .min(1)
    .refine(
      (events) =>
        events.every((event, index) => index === 0 || event.year >= events[index - 1]!.year),
      'Oldest first',
    )
    .refine(
      (events) => new Set(events.map((event) => event.key)).size === events.length,
      'Each event once',
    ),
});
export type AboutContent = z.infer<typeof aboutContentSchema>;

/** Contact page: train times between the cities (template values). */
export const contactContentSchema = z.object({
  placeholder: z.boolean(),
  trains: z
    .array(
      z
        .object({ from: citySchema, to: citySchema, minutes: z.number().int().min(10).max(1440) })
        .refine((route) => route.from !== route.to, 'Two different cities'),
    )
    .min(1),
});

export type ContactContent = z.infer<typeof contactContentSchema>;
