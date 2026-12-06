import type { Locale } from '@/i18n/routing';

/**
 * Locale tags used with Intl. Arabic uses Moroccan conventions with Western digits
 * (1, 2, 3), which is what Moroccan property listings use.
 */
const intlLocales: Record<Locale, string> = {
  en: 'en-GB',
  fr: 'fr-FR',
  ar: 'ar-MA-u-nu-latn',
};

export function intlLocale(locale: Locale): string {
  return intlLocales[locale];
}
