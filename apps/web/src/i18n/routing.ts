import { defineRouting } from 'next-intl/routing';

/** Every language has its own prefix: /en, /fr, /ar. Slugs stay in English in all three. */
export const routing = defineRouting({
  locales: ['en', 'fr', 'ar'],
  defaultLocale: 'en',
  localePrefix: 'always',
});

export type Locale = (typeof routing.locales)[number];

/** Arabic is written right to left; the layout sets `dir` from this. */
export function localeDirection(locale: Locale): 'ltr' | 'rtl' {
  return locale === 'ar' ? 'rtl' : 'ltr';
}
