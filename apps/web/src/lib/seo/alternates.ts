import { getPathname } from '@/i18n/navigation';
import { routing, type Locale, type ServedLocale } from '@/i18n/routing';
import { env } from '@/lib/env';

/** Absolute URL of a path in one language: ("/", "fr") → "https://riva.ma/fr". */
export function localizedUrl(path: string, locale: Locale): string {
  return `${env.NEXT_PUBLIC_SITE_URL}${getPathname({ href: path, locale: locale as ServedLocale })}`;
}

/** Canonical + hreflang for a page (x-default = English). */
export function alternatesFor(path: string, locale: Locale) {
  return {
    canonical: localizedUrl(path, locale),
    languages: {
      ...Object.fromEntries(routing.locales.map((other) => [other, localizedUrl(path, other)])),
      'x-default': localizedUrl(path, routing.defaultLocale),
    },
  };
}
