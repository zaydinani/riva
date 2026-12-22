import { useLocale, useTranslations } from 'next-intl';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading } from '@/components/ui/Heading';
import { Price } from '@/components/ui/Price';
import { StatusTag } from '@/components/ui/StatusTag';
import type { Locale } from '@/i18n/routing';
import { localize } from '@/lib/data/listingText';
import type { Advisor, Listing, ListingDetails } from '@/lib/data/schemas';
import { formatArea, formatDate, formatMoney, formatNumber } from '@/lib/format';
import { summaryFactIcons, type SummaryFact } from '@/config/listingIcons';
import { Icon } from '@/components/ui/Icon';
import styles from './ListingSummary.module.scss';

type ListingSummaryProps = {
  listing: Listing;
  details: ListingDetails;
  advisor: Advisor;
};

type Fact = { icon: SummaryFact; value: string; label: string };

/**
 * The top of a home's page: city, status and reference, the title (the page's H1), the price
 * with its note, then the key facts in one row. The facts depend on the offer: building facts for
 * a sale, the lease for a rental, guests and minimum stay for a short stay.
 */
export function ListingSummary({ listing, details, advisor }: ListingSummaryProps) {
  const t = useTranslations('property');
  const tCities = useTranslations('cities');
  const tModes = useTranslations('listingModes');
  const tUnits = useTranslations('units');
  const locale = useLocale() as Locale;
  const number = (value: number) => formatNumber(value, locale);
  const months = (count: number) => t('months', { count });

  const facts: Fact[] = [];
  const add = (icon: SummaryFact, value: string | undefined, label: string) => {
    if (value !== undefined) facts.push({ icon, value, label });
  };
  let note: string | undefined;

  if (listing.mode === 'buy') {
    add('area', formatArea(listing.area, locale), t('facts.area'));
    add('plot', listing.plot ? formatArea(listing.plot, locale) : undefined, t('facts.plot'));
    add('bedrooms', number(listing.bedrooms), t('facts.bedrooms'));
    add('bathrooms', number(listing.bathrooms), t('facts.bathrooms'));
    add(
      'floors',
      details.sale?.floors ? number(details.sale.floors) : undefined,
      t('facts.floors'),
    );
    // A year, never grouped ("2015", not "2,015").
    add(
      'built',
      details.sale?.yearBuilt ? String(details.sale.yearBuilt) : undefined,
      t('facts.built'),
    );
    if (listing.price !== null) {
      note = t('summary.perM2', {
        price: formatMoney(Math.round(listing.price / listing.area), locale),
        date: formatDate(listing.listedAt, locale, 'medium'),
      });
    }
  } else if (listing.mode === 'rent' && details.rent) {
    const { rent } = details;
    add('area', formatArea(listing.area, locale), t('facts.area'));
    add('bedrooms', number(listing.bedrooms), t('facts.bedrooms'));
    add('deposit', months(rent.depositMonths), t('facts.deposit'));
    add(
      'charges',
      rent.charges ? formatMoney(rent.charges, locale) : t('facts.included'),
      t('facts.charges'),
    );
    add('minLease', months(rent.minLeaseMonths), t('facts.minLease'));
    add(
      'availableFrom',
      formatDate(rent.availableFrom, locale, 'medium'),
      t('facts.availableFrom'),
    );
    note = rent.charges
      ? t('summary.rentCharges', {
          charges: formatMoney(rent.charges, locale),
          months: months(rent.depositMonths),
        })
      : t('summary.rentIncluded', { months: months(rent.depositMonths) });
  } else if (listing.mode === 'stay' && details.stay) {
    const pool = details.amenities.find((amenity) => amenity.id === 'pool');
    add('guests', number(listing.guests ?? 0), t('facts.guests'));
    add('bedrooms', number(listing.bedrooms), t('facts.bedrooms'));
    add('bathrooms', number(listing.bathrooms), t('facts.bathrooms'));
    add('inside', formatArea(listing.area, locale), t('facts.inside'));
    if (pool && details.stay.pool) {
      add(
        'pool',
        t(`facts.${details.stay.pool}`),
        pool.note ? `${t('facts.pool')}, ${localize(pool.note, locale)}` : t('facts.pool'),
      );
    }
    add('minStay', tUnits('nights', { count: details.stay.minNights }), t('facts.minStay'));
    note = t('summary.stayFor', { count: listing.guests ?? 0 });
  }

  const period = listing.mode === 'rent' ? 'month' : listing.mode === 'stay' ? 'night' : undefined;

  return (
    <div className={styles.listingSummary}>
      <div className={styles.listingSummaryHead}>
        <div className={styles.listingSummaryTitleGroup}>
          <p className={styles.listingSummaryMeta}>
            <span className={styles.listingSummaryCity}>{tCities(listing.city)}</span>
            <StatusTag status={listing.status} />
            <span className={styles.listingSummaryRef}>{t('ref', { ref: listing.ref })}</span>
          </p>
          <Heading as="h1" size="4xl" className={styles.listingSummaryTitle}>
            {localize(listing.title, locale)}
          </Heading>
          {listing.mode === 'stay' && (
            <p className={styles.listingSummaryVisit}>
              {t('summary.visited', {
                advisor: advisor.name,
                date: formatDate(listing.visit.date, locale, 'medium'),
                minutes: advisor.replyMinutes,
              })}
            </p>
          )}
        </div>
        <div className={styles.listingSummaryPrice}>
          <Eyebrow>{tModes(listing.mode)}</Eyebrow>
          <Price
            amount={listing.price}
            period={period}
            size="lg"
            className={styles.listingSummaryAmount}
          />
          {note && <p className={styles.listingSummaryNote}>{note}</p>}
        </div>
      </div>

      <dl className={styles.listingSummaryFacts} aria-label={t('facts.label')}>
        {facts.map((fact) => (
          <div key={fact.label} className={styles.listingSummaryFact}>
            <dt className={styles.listingSummaryFactLabel}>{fact.label}</dt>
            <dd className={styles.listingSummaryFactValue}>
              <Icon
                icon={summaryFactIcons[fact.icon]}
                size="md"
                className={styles.listingSummaryFactIcon}
              />
              {fact.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
