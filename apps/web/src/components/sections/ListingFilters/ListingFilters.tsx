import { useTranslations } from 'next-intl';
import { featureIcons } from '@/config/listingIcons';
import { ChoiceTile } from '@/components/forms/ChoiceTile';
import { FilterField } from '@/components/forms/FilterField';
import { PriceRange } from '@/components/forms/PriceRange';
import { Button } from '@/components/ui/Button';
import { FilterPanel } from '@/components/ui/FilterPanel';
import { Icon } from '@/components/ui/Icon';
import { Link } from '@/i18n/navigation';
import {
  listedWithinValues,
  maxBathsStep,
  maxBedsStep,
  type ListingQuery,
} from '@/lib/data/listingQuery';
import { featureValues } from '@/lib/data/vocabulary';
import styles from './ListingFilters.module.scss';

type ListingFiltersProps = {
  query: ListingQuery;
  /** Prices the other filters keep, for the histogram. */
  prices: number[];
  /** Homes matching now ("Show 8 homes"). */
  total: number;
  activeCount: number;
  clearHref: string;
  formId: string;
};

/** 0 = any, then 1, 2… up to `max`, the last one read as "max+". */
function steps(max: number) {
  return Array.from({ length: max + 1 }, (_, step) => step);
}

/**
 * The filter column: price (histogram, slider, typed range), bedrooms, bathrooms, living area,
 * features, when listed, and "Hide homes under offer". On phones and tablets it opens as a sheet.
 * Every field belongs to the filter form, so the results follow each change.
 */
export function ListingFilters({
  query,
  prices,
  total,
  activeCount,
  clearHref,
  formId,
}: ListingFiltersProps) {
  const t = useTranslations('properties.filters');
  const tCommon = useTranslations('common');
  const tFeatures = useTranslations('features');

  const stepTiles = (name: 'beds' | 'baths', max: number, current: number | undefined) =>
    steps(max).map((step) => (
      <ChoiceTile
        key={step}
        type="radio"
        name={name}
        value={step === 0 ? '' : String(step)}
        checked={(current ?? 0) === step}
        form={formId}
        ariaLabel={
          step === 0
            ? t(name === 'beds' ? 'anyBedrooms' : 'anyBathrooms')
            : t(name === 'beds' ? 'atLeastBedrooms' : 'atLeastBathrooms', { count: step })
        }
      >
        {step === 0 ? t('any') : step === max ? `${step}+` : step}
      </ChoiceTile>
    ));

  return (
    <FilterPanel
      title={t('title')}
      openLabel={t('open')}
      closeLabel={t('close')}
      count={activeCount}
      headerAction={
        <Link href={clearHref} scroll={false} className={styles.listingFiltersClear}>
          {tCommon('clearAll')}
        </Link>
      }
    >
      <fieldset className={styles.listingFiltersGroup}>
        <legend className={styles.listingFiltersLegend}>{t(`price.${query.mode ?? 'all'}`)}</legend>
        <PriceRange
          prices={prices}
          min={query.minPrice}
          max={query.maxPrice}
          form={formId}
          labels={{
            min: t('min'),
            max: t('max'),
            any: t('any'),
            minPrice: t('minPrice'),
            maxPrice: t('maxPrice'),
          }}
        />
      </fieldset>

      <fieldset className={styles.listingFiltersGroup}>
        <legend className={styles.listingFiltersLegend}>{t('bedrooms')}</legend>
        <div className={styles.listingFiltersSteps}>
          {stepTiles('beds', maxBedsStep, query.beds)}
        </div>
      </fieldset>

      <fieldset className={styles.listingFiltersGroup}>
        <legend className={styles.listingFiltersLegend}>{t('bathrooms')}</legend>
        <div className={styles.listingFiltersSteps}>
          {stepTiles('baths', maxBathsStep, query.baths)}
        </div>
      </fieldset>

      <fieldset className={styles.listingFiltersGroup}>
        <legend className={styles.listingFiltersLegend}>{t('area')}</legend>
        <div className={styles.listingFiltersRange}>
          <FilterField
            kind="number"
            name="minArea"
            label={t('min')}
            value={query.minArea}
            placeholder={t('any')}
            form={formId}
          />
          <span className={styles.listingFiltersDash} aria-hidden="true">
            –
          </span>
          <FilterField
            kind="number"
            name="maxArea"
            label={t('max')}
            value={query.maxArea}
            placeholder={t('any')}
            form={formId}
          />
        </div>
      </fieldset>

      <fieldset className={styles.listingFiltersGroup}>
        <legend className={styles.listingFiltersLegend}>{t('features')}</legend>
        <div className={styles.listingFiltersFeatures}>
          {featureValues.map((feature) => (
            <ChoiceTile
              key={feature}
              type="checkbox"
              name="features"
              value={feature}
              checked={query.features.includes(feature)}
              form={formId}
              variant="feature"
              icon={<Icon icon={featureIcons[feature]} />}
            >
              {tFeatures(feature)}
            </ChoiceTile>
          ))}
        </div>
      </fieldset>

      <fieldset className={styles.listingFiltersGroup}>
        <legend className={styles.listingFiltersLegend}>{t('listed')}</legend>
        <FilterField
          kind="select"
          name="listed"
          label={t('listed')}
          hideLabel
          value={query.listed ? String(query.listed) : ''}
          options={[
            { value: '', label: t('listedAny') },
            ...listedWithinValues.map((days) => ({
              value: String(days),
              label: t('listedDays', { days }),
            })),
          ]}
          form={formId}
        />
      </fieldset>

      <fieldset className={styles.listingFiltersGroup}>
        <legend className={styles.listingFiltersLegend}>{t('status')}</legend>
        <ChoiceTile
          type="checkbox"
          name="hideOffer"
          value="1"
          checked={query.hideOffer}
          form={formId}
          variant="switch"
        >
          {t('hideUnderOffer')}
        </ChoiceTile>
      </fieldset>

      <div className={styles.listingFiltersFooter}>
        <Button type="submit" form={formId} fullWidth data-close-panel>
          {t('show', { count: total })}
        </Button>
      </div>
    </FilterPanel>
  );
}
