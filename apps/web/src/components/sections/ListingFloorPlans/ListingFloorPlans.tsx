import { useLocale, useTranslations } from 'next-intl';
import { FloorPlan } from '@/components/ui/FloorPlan';
import type { Locale } from '@/i18n/routing';
import type { Listing } from '@/lib/data/schemas';
import { floorPlanFor } from '@/lib/floorPlan/layout';
import { formatArea } from '@/lib/format';
import { PropertyBlock } from '../PropertyBlock';
import styles from './ListingFloorPlans.module.scss';

type ListingFloorPlansProps = {
  /** The home: its plans are drawn from its own rooms and sizes. */
  listing: Pick<Listing, 'slug' | 'type' | 'bedrooms' | 'bathrooms' | 'floorPlans'>;
};

/** One drawing per level with its area. Nothing when the agency has no plans for the home. */
export function ListingFloorPlans({ listing }: ListingFloorPlansProps) {
  const plans = listing.floorPlans;
  const t = useTranslations('property.plans');
  const tLevels = useTranslations('levels');
  const locale = useLocale() as Locale;
  if (plans.length === 0) return null;

  return (
    <PropertyBlock id="plans" titleId="plans-title" title={t('title')}>
      <div className={styles.listingFloorPlans}>
        {plans.map((plan, index) => (
          <figure key={plan.level} className={styles.listingFloorPlansItem}>
            <figcaption className={styles.listingFloorPlansCaption}>
              <span className={styles.listingFloorPlansLevel}>{tLevels(plan.level)}</span>
              <span className={styles.listingFloorPlansArea}>{formatArea(plan.area, locale)}</span>
            </figcaption>
            <FloorPlan
              label={t('label', { name: tLevels(plan.level) })}
              plan={floorPlanFor(listing, index)}
            />
          </figure>
        ))}
      </div>
    </PropertyBlock>
  );
}
