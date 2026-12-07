import { useTranslations } from 'next-intl';
import { Shoreline } from '@/components/ui/Shoreline';
import styles from './OwnerQuote.module.scss';

/** One owner's words, large, between the benefits and the valuation form (demo quote). */
export function OwnerQuote() {
  const t = useTranslations('listProperty.quote');
  return (
    <div className={styles.ownerQuote}>
      <figure className={styles.ownerQuoteFigure}>
        <Shoreline variant="divider" className={styles.ownerQuoteLine} />
        <blockquote className={styles.ownerQuoteText}>
          <p>{t('text')}</p>
        </blockquote>
        <figcaption className={styles.ownerQuoteBy}>
          <span className={styles.ownerQuoteName}>{t('name')}</span>
          {t('role')}
        </figcaption>
      </figure>
    </div>
  );
}
