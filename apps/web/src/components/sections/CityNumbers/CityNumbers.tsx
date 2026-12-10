import { useLocale, useTranslations } from 'next-intl';
import type { Locale } from '@/i18n/routing';
import type { City, CityFacts } from '@/lib/data/schemas';
import { formatMoney, formatNumber } from '@/lib/format';
import { CountUp } from '@/components/ui/CountUp';
import styles from './CityNumbers.module.scss';

type CityNumbersProps = { city: City; numbers: CityFacts['numbers'] };

/** "1,650 MAD" → the amount large and the currency small, so long prices fit two columns. */
function MoneyValue({ amount, locale }: { amount: number; locale: Locale }) {
  // formatMoney joins the two with a no-break space.
  const [, number, currency] = /^(.+)\s(\S+)$/u.exec(formatMoney(amount, locale)) ?? [];
  return (
    <>
      {number} <span className={styles.cityNumbersCurrency}>{currency}</span>
    </>
  );
}

/** Four numbers about the city: homes listed, price per m², average rent, short stays from. */
export function CityNumbers({ city, numbers }: CityNumbersProps) {
  const t = useTranslations('cityPage.numbers');
  const tCities = useTranslations('cities');
  const locale = useLocale() as Locale;

  const stats = [
    { key: 'homesListed', value: formatNumber(numbers.homesListed, locale) },
    {
      key: 'pricePerSquareMetre',
      value: <MoneyValue amount={numbers.pricePerSquareMetre} locale={locale} />,
    },
    { key: 'averageRent', value: <MoneyValue amount={numbers.averageRent} locale={locale} /> },
    { key: 'staysFrom', value: <MoneyValue amount={numbers.staysFrom} locale={locale} /> },
  ] as const;

  return (
    <dl className={styles.cityNumbers} aria-label={t('label', { city: tCities(city) })}>
      {stats.map((stat) => (
        <div key={stat.key} className={styles.cityNumbersItem}>
          <dt className={styles.cityNumbersLabel}>{t(stat.key)}</dt>
          <dd className={styles.cityNumbersValue}>
            {/* Only counts count up; prices stay still. */}
            {typeof stat.value === 'string' ? <CountUp>{stat.value}</CountUp> : stat.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
