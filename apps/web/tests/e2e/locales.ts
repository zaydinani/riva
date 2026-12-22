import { routing } from '../../src/i18n/routing';

/**
 * The languages the site serves today, read from the routing so the specs follow the switch:
 * Arabic is off since 2026-12-09 and comes back by adding 'ar' to `routing.locales`.
 */
export const locales = routing.locales;

/** Right-to-left checks only run while Arabic is served. */
export const servesArabic = (routing.locales as readonly string[]).includes('ar');
