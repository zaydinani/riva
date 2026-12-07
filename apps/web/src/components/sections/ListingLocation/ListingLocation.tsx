import { useLocale, useTranslations } from 'next-intl';
import { emphasis } from '@/components/ui/Heading';
import type { Locale } from '@/i18n/routing';
import { localize } from '@/lib/data/listingText';
import type { Listing, ListingDetails } from '@/lib/data/schemas';
import { formatDecimal, formatNumber } from '@/lib/format';
import { PropertyBlock } from '../PropertyBlock';
import { AreaMap } from './AreaMap';
import styles from './ListingLocation.module.scss';

type ListingLocationProps = {
  mode: Listing['mode'];
  /** Approximate position (never the exact address). */
  location: Listing['location'];
  nearby: ListingDetails['nearby'];
};

/**
 * Where the home is: a map of the approximate area (a circle, never a pin on the house) and the
 * time to the places that matter, by car or on foot.
 */
export function ListingLocation({ mode, location, nearby }: ListingLocationProps) {
  const t = useTranslations('property.location');
  const tPlaces = useTranslations('places');
  const locale = useLocale() as Locale;

  return (
    <PropertyBlock
      titleId="location-title"
      title={mode === 'stay' ? t.rich('stay', { em: emphasis }) : t('home')}
    >
      <AreaMap
        lat={location.lat}
        lng={location.lng}
        label={t('map')}
        note={mode === 'stay' ? t('noteBooking') : t('noteViewing')}
      />
      <ul className={styles.listingLocationList}>
        {nearby.map((spot) => {
          const place = tPlaces(spot.place);
          return (
            <li key={`${spot.place}-${spot.minutes}`} className={styles.listingLocationItem}>
              <span className={styles.listingLocationPlace}>
                {spot.name ? t('named', { place, name: localize(spot.name, locale) }) : place}
              </span>
              {spot.km !== undefined && (
                <span className={styles.listingLocationKm}>
                  {t('km', { km: formatDecimal(spot.km, locale) })}
                </span>
              )}
              <span className={styles.listingLocationTime}>
                {t(spot.by, { minutes: formatNumber(spot.minutes, locale) })}
              </span>
            </li>
          );
        })}
      </ul>
    </PropertyBlock>
  );
}
