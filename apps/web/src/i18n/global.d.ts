import type messages from '../messages/en.json';
import type { routing } from './routing';

// Typed locales and message keys: a missing or misspelled key is a TypeScript error.
declare module 'next-intl' {
  interface AppConfig {
    Locale: (typeof routing.locales)[number];
    Messages: typeof messages;
  }
}
