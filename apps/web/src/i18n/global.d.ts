import type messages from '../messages/en.json';
import type { Locale } from './routing';

// Typed locales and message keys: a missing or misspelled key is a TypeScript error.
declare module 'next-intl' {
  interface AppConfig {
    // Every language the texts exist in; the site serves only `routing.locales`.
    Locale: Locale;
    Messages: typeof messages;
  }
}
