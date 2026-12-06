import { brand } from '@/brand.config';
import type { Locale } from '@/i18n/routing';
import { intlLocale } from './intlLocale';

/**
 * Prices are whole dirhams (no cents) and always read "amount + currency":
 * "1,650,000 MAD", "1 650 000 MAD", "1,650,000 د.م.".
 */
export function formatMoney(amount: number, locale: Locale): string {
  if (!Number.isInteger(amount) || amount < 0) {
    throw new RangeError(`Prices are whole, positive dirhams; got ${amount}.`);
  }
  const parts = new Intl.NumberFormat(intlLocale(locale), {
    style: 'currency',
    currency: brand.currency,
    // Latin letters (MAD) in English and French, the Arabic abbreviation on /ar.
    currencyDisplay: locale === 'ar' ? 'symbol' : 'code',
    maximumFractionDigits: 0,
  }).formatToParts(amount);

  const currency = parts.find((part) => part.type === 'currency')?.value ?? brand.currency;
  const number = parts
    .filter((part) => ['integer', 'group'].includes(part.type))
    .map((part) => part.value)
    .join('');
  return `${number} ${currency.replace(/‏/g, '')}`;
}
