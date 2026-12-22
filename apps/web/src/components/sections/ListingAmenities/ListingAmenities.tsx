import { useLocale, useTranslations } from 'next-intl';
import { emphasis } from '@/components/ui/Heading';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Icon } from '@/components/ui/Icon';
import { amenityIcons } from '@/config/listingIcons';
import type { Locale } from '@/i18n/routing';
import { localize } from '@/lib/data/listingText';
import type { ListingDetails } from '@/lib/data/schemas';
import { amenityGroups, amenityGroupValues } from '@/lib/data/vocabulary';
import { PropertyBlock } from '../PropertyBlock';
import styles from './ListingAmenities.module.scss';

type ListingAmenitiesProps = {
  amenities: ListingDetails['amenities'];
  /** `grouped` = Inside / Outside / Services (sales and rentals); `flat` = "What's included". */
  layout: 'grouped' | 'flat';
};

/** A home's amenities, each with its own icon and its detail line when there is one. */
export function ListingAmenities({ amenities, layout }: ListingAmenitiesProps) {
  const t = useTranslations('property.amenities');
  const tAmenities = useTranslations('amenities');
  const locale = useLocale() as Locale;

  const item = ({ id, note }: ListingDetails['amenities'][number]) => (
    <li key={id} className={styles.listingAmenitiesItem}>
      <span className={styles.listingAmenitiesIcon}>
        <Icon icon={amenityIcons[id]} size="sm" />
      </span>
      <span>
        {tAmenities(id)}
        {note && <span className={styles.listingAmenitiesNote}>{localize(note, locale)}</span>}
      </span>
    </li>
  );

  if (layout === 'flat') {
    return (
      <PropertyBlock titleId="amenities-title" title={t.rich('included', { em: emphasis })}>
        <ul className={styles.listingAmenitiesFlat}>{amenities.map(item)}</ul>
      </PropertyBlock>
    );
  }

  const groups = amenityGroupValues
    .map((group) => ({
      group,
      items: amenities.filter((amenity) =>
        (amenityGroups[group] as readonly string[]).includes(amenity.id),
      ),
    }))
    .filter(({ items }) => items.length > 0);

  return (
    <PropertyBlock titleId="amenities-title" title={t('features')}>
      <div className={styles.listingAmenitiesGroups}>
        {groups.map(({ group, items }) => (
          <div key={group}>
            <Eyebrow as="p" className={styles.listingAmenitiesGroupTitle}>
              {tAmenities(`groups.${group}`)}
            </Eyebrow>
            <ul className={styles.listingAmenitiesList}>{items.map(item)}</ul>
          </div>
        ))}
      </div>
    </PropertyBlock>
  );
}
