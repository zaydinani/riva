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
