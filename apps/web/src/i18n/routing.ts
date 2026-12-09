import { defineRouting } from 'next-intl/routing';

/** Every language the texts and content are written in (Arabic included). */
export const contentLocales = ['en', 'fr', 'ar'] as const;

/**
 * Languages the site serves, each with its own prefix: /en, /fr. Slugs stay in English.
 * Arabic is switched off for now (owner, 2026-12-09): its texts and the RTL styles stay in place;
 * add 'ar' back here to bring it back.
 */
export const routing = defineRouting({
  locales: ['en', 'fr'],
  defaultLocale: 'en',
  localePrefix: 'always',
  // Pages write canonical + hreflang themselves from NEXT_PUBLIC_SITE_URL; the proxy's own
  // `Link` headers would use the request host and contradict them.
  alternateLinks: false,
});

export type Locale = (typeof contentLocales)[number];

/** A language the site actually serves. */
export type ServedLocale = (typeof routing.locales)[number];

/** Arabic is written right to left; the layout sets `dir` from this. */
export function localeDirection(locale: Locale): 'ltr' | 'rtl' {
  return locale === 'ar' ? 'rtl' : 'ltr';
}
