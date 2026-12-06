import { brand } from '@/brand.config';
import type { Locale } from '@/i18n/routing';
import { intlLocale } from './intlLocale';

const styles = {
  /** 6 December 2026 */
  long: { day: 'numeric', month: 'long', year: 'numeric' },
  /** 6 Dec 2026 */
  medium: { day: 'numeric', month: 'short', year: 'numeric' },
  /** Sat 6 Dec */
  short: { weekday: 'short', day: 'numeric', month: 'short' },
  /** December 2026 (calendar headings) */
  month: { month: 'long', year: 'numeric' },
} satisfies Record<string, Intl.DateTimeFormatOptions>;

export type DateStyle = keyof typeof styles;

/** Dates are always shown in the agency's time zone (Africa/Casablanca). */
export function formatDate(date: Date | string, locale: Locale, style: DateStyle = 'long'): string {
  const value = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat(intlLocale(locale), {
    ...styles[style],
    timeZone: brand.timeZone,
  }).format(value);
}

/** "09:30" style times, 24-hour, in the agency's time zone. */
export function formatTime(date: Date | string, locale: Locale): string {
  const value = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat(intlLocale(locale), {
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
    timeZone: brand.timeZone,
  }).format(value);
}

/** Today's date in the agency's time zone, as `YYYY-MM-DD`. */
export function todayInShop(now: Date = new Date()): string {
  // en-CA writes dates as YYYY-MM-DD.
  return new Intl.DateTimeFormat('en-CA', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    timeZone: brand.timeZone,
  }).format(now);
}

export { daysBetween } from './days';
