import type { Locale } from '@/i18n/routing';
import { intlLocale } from './intlLocale';

/** 1650000 → "1,650,000" (en), "1 650 000" (fr). */
export function formatNumber(value: number, locale: Locale): string {
  return new Intl.NumberFormat(intlLocale(locale), { maximumFractionDigits: 0 }).format(value);
}

/** Living area: 128 → "128 m²". */
export function formatArea(squareMetres: number, locale: Locale): string {
  return `${formatNumber(squareMetres, locale)} m²`;
}

/** Distances with at most one decimal: 1.2 → "1.2" (en), "1,2" (fr). Units come from messages. */
export function formatDecimal(value: number, locale: Locale): string {
  return new Intl.NumberFormat(intlLocale(locale), { maximumFractionDigits: 1 }).format(value);
}

/** Percentages with at most one decimal: 2.5 → "2.5%" (en), "2,5 %" (fr). */
export function formatPercent(percent: number, locale: Locale): string {
  return new Intl.NumberFormat(intlLocale(locale), {
    style: 'percent',
    maximumFractionDigits: 1,
  }).format(percent / 100);
}

/** Travel times: 130 → "2 hrs 10 mins" (en), "2 h 10 min" (fr); 20 → "20 min". */
export function formatDuration(minutes: number, locale: Locale): string {
  const unit = (value: number, name: 'hour' | 'minute') =>
    new Intl.NumberFormat(intlLocale(locale), {
      style: 'unit',
      unit: name,
      unitDisplay: 'short',
    }).format(value);
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (hours === 0) return unit(rest, 'minute');
  return rest === 0 ? unit(hours, 'hour') : `${unit(hours, 'hour')} ${unit(rest, 'minute')}`;
}

/** ["Tangier", "Casablanca"] → "Tangier and Casablanca" (en), "Tanger et Casablanca" (fr). */
export function formatList(items: readonly string[], locale: Locale): string {
  return new Intl.ListFormat(intlLocale(locale), { type: 'conjunction' }).format(items);
}
