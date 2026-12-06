import clsx from 'clsx';
import { useLocale, useTranslations } from 'next-intl';
import { formatMoney } from '@/lib/format';
import styles from './Price.module.scss';

const sizeClass = { sm: styles.priceSm, md: styles.priceMd, lg: styles.priceLg } as const;

type PriceProps = {
  /** Whole dirhams; `null` shows "Price on request". */
  amount: number | null;
  /** Rent per month, stay per night; nothing for sales. */
  period?: 'month' | 'night';
  /** Adds "From" before the amount (lowest of several prices). */
  from?: boolean;
  size?: keyof typeof sizeClass;
  className?: string;
};

/** A price in MAD, always visible: the amount or "Price on request", never hidden. */
export function Price({ amount, period, from = false, size = 'md', className }: PriceProps) {
  const t = useTranslations('price');
  const locale = useLocale();
  const classes = clsx(styles.price, sizeClass[size], className);

  if (amount === null) {
    return <span className={clsx(classes, styles.priceOnRequest)}>{t('onRequest')}</span>;
  }

  return (
    <span className={classes}>
      {from && <span className={styles.priceFrom}>{t('from')} </span>}
      <data value={amount} className={styles.priceAmount}>
        {formatMoney(amount, locale)}
      </data>
      {period && (
        <span className={styles.pricePeriod}>
          {' '}
          {t(period === 'month' ? 'perMonth' : 'perNight')}
        </span>
      )}
    </span>
  );
}
