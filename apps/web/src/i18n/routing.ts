import { defineRouting } from 'next-intl/routing';

/** Every language has its own prefix: /en, /fr, /ar. Slugs stay in English in all three. */
export const routing = defineRouting({
  locales: ['en', 'fr', 'ar'],
  defaultLocale: 'en',
  localePrefix: 'always',
  // Pages write canonical + hreflang themselves from NEXT_PUBLIC_SITE_URL; the proxy's own
  // `Link` headers would use the request host and contradict them.
  alternateLinks: false,
});

export type Locale = (typeof routing.locales)[number];

/** Arabic is written right to left; the layout sets `dir` from this. */
export function localeDirection(locale: Locale): 'ltr' | 'rtl' {
  return locale === 'ar' ? 'rtl' : 'ltr';
}
