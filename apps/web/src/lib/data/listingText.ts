import type { Locale } from '@/i18n/routing';
import { daysBetween } from '@/lib/format/days';
import type { Listing, Localized } from './schemas';

/*
 * Helpers safe for client components: they don't import the content files, so the listings
 * are not shipped to the browser just to translate a title.
 */

/** The text of a translated field in the page's language. */
export function localize(text: Localized, locale: Locale): string {
  return text[locale];
}

/** Path of a listing's page. */
export function listingHref(listing: Pick<Listing, 'slug'>): string {
  return `/properties/${listing.slug}`;
}

/** A home is "new" for this many days after it went online. */
export const newListingDays = 14;

/** Computed from `listedAt`, never set by hand. `today` is `YYYY-MM-DD` in the shop's zone. */
export function isNewListing(listing: Pick<Listing, 'listedAt'>, today: string): boolean {
  const age = daysBetween(listing.listedAt, today);
  return age >= 0 && age < newListingDays;
}

export type ListingTag = 'under-offer' | 'new' | 'available';

/** The one tag on a card's photo: under offer first, then new, else available. */
export function listingTag(
  listing: Pick<Listing, 'status' | 'listedAt'>,
  today: string,
): ListingTag {
  if (listing.status === 'under-offer') return 'under-offer';
  return isNewListing(listing, today) ? 'new' : 'available';
}

/** Photos of a home: the cover and its gallery. */
export function photoTotal(listing: Pick<Listing, 'gallery'>): number {
  return 1 + listing.gallery.length;
}
