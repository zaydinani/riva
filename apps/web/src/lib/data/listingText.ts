import type { Locale } from '@/i18n/routing';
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
