import { ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { ListingCard } from '@/components/sections/ListingCard';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { emphasis } from '@/components/ui/Heading';
import { Icon } from '@/components/ui/Icon';
import { listingQueryHref, type ListingQuery } from '@/lib/data/listingQuery';
import type { Listing } from '@/lib/data/schemas';
import styles from './ListingResults.module.scss';

type ListingResultsProps = {
  query: ListingQuery;
  /** The homes shown (first pages). */
  items: Listing[];
  total: number;
  today: string;
  clearHref: string;
  /** Render the cards (grid view) or only the empty state and pager (map view). */
  showCards?: boolean;
};

/**
 * The grid of large cards, two a row from tablets, then "Showing 10 of 12" and "Show more homes".
 * Nothing found: the shoreline, a way to clear the filters and "Find me a home".
 */
export function ListingResults({
  query,
  items,
  total,
  today,
  clearHref,
  showCards = true,
}: ListingResultsProps) {
  const t = useTranslations('properties');

  if (total === 0) {
    return (
      <EmptyState
        className={styles.listingResultsEmpty}
        title={t.rich('empty.title', { em: emphasis })}
        text={t('empty.text')}
        action={
          <div className={styles.listingResultsEmptyActions}>
            <Button variant="outline" href={clearHref} scroll={false}>
              {t('empty.clear')}
            </Button>
            <Button href="/find-a-home" iconEnd={<Icon icon={ArrowRight} mirrorInRtl />}>
              {t('empty.find')}
            </Button>
          </div>
        }
      />
    );
  }

  const shownPercent = Math.round((items.length / total) * 100);

  return (
    <>
      {showCards && (
        <ul className={styles.listingResultsGrid}>
          {items.map((listing) => (
            <li key={listing.id}>
              <ListingCard listing={listing} today={today} headingLevel="h2" />
            </li>
          ))}
        </ul>
      )}
      <div className={styles.listingResultsPager}>
        <p className={styles.listingResultsCount}>
          {t('results.showing', { shown: items.length, total })}
        </p>
        <span className={styles.listingResultsBar} aria-hidden="true">
          <span
            className={styles.listingResultsBarFill}
            style={{ inlineSize: `${shownPercent}%` }}
          />
        </span>
        {items.length < total && (
          <Button
            variant="outline"
            href={listingQueryHref({ ...query, page: query.page + 1 })}
            scroll={false}
          >
            {t('results.showMore')}
          </Button>
        )}
      </div>
    </>
  );
}
