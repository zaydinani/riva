import { MapPin } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { modeIcons, propertyTypeIcons } from '@/config/listingIcons';
import { ChoiceTile } from '@/components/forms/ChoiceTile';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading, emphasis } from '@/components/ui/Heading';
import { Icon } from '@/components/ui/Icon';
import { VisuallyHidden } from '@/components/ui/VisuallyHidden';
import { Link } from '@/i18n/navigation';
import { listingQueryHref, type ListingQuery } from '@/lib/data/listingQuery';
import { cityValues, modeValues, propertyTypeValues, type Mode } from '@/lib/data/vocabulary';
import styles from './ListingsHeader.module.scss';

type ListingsHeaderProps = {
  query: ListingQuery;
  /** Homes per offer tab, with the other filters applied. */
  counts: Record<'all' | Mode, number>;
  /** `id` of the filter form the inputs belong to. */
  formId: string;
};

/**
 * Top of the Properties page: breadcrumb, a title that follows the choices ("Homes for sale in
 * Marrakech"), the All / Buy / Rent / Short stay tabs with counts, the city buttons and the
 * property type tiles. Every choice is a real radio button or checkbox of the filter form.
 */
export function ListingsHeader({ query, counts, formId }: ListingsHeaderProps) {
  const t = useTranslations('properties');
  const tCommon = useTranslations('common');
  const tModes = useTranslations('modes');
  const tCities = useTranslations('cities');
  const tTypes = useTranslations('propertyTypes');

  const modeKey = query.mode ?? 'all';
  const noType = query.types.length === 0;

  return (
    <section className={styles.listingsHeader}>
      <div className={styles.listingsHeaderInner}>
        <Breadcrumbs
          label={tCommon('breadcrumbs')}
          items={[{ label: t('breadcrumbHome'), href: '/' }, { label: t('breadcrumb') }]}
        />

        <div className={styles.listingsHeaderRow}>
          <div className={styles.listingsHeaderTitle}>
            <Eyebrow dash>{t('eyebrow')}</Eyebrow>
            <Heading as="h1" size="4xl">
              {t.rich(`title.${modeKey}`, {
                em: emphasis,
                place: query.city ? tCities(query.city) : t('morocco'),
                scope: query.city ? 'city' : 'country',
              })}
            </Heading>
          </div>

          <fieldset className={styles.listingsHeaderModes}>
            <legend>
              <VisuallyHidden>{tModes('label')}</VisuallyHidden>
            </legend>
            {(['all', ...modeValues] as const).map((mode) => (
              <ChoiceTile
                key={mode}
                type="radio"
                name="mode"
                value={mode === 'all' ? '' : mode}
                checked={modeKey === mode}
                form={formId}
                variant="tab"
                icon={<Icon icon={modeIcons[mode]} />}
                count={counts[mode]}
              >
                {tModes(mode)}
              </ChoiceTile>
            ))}
          </fieldset>
        </div>

        <fieldset className={styles.listingsHeaderCities}>
          <legend className={styles.listingsHeaderLegend}>{t('cityLabel')}</legend>
          <div className={styles.listingsHeaderCityList}>
            {(['all', ...cityValues] as const).map((city) => (
              <ChoiceTile
                key={city}
                type="radio"
                name="city"
                value={city === 'all' ? '' : city}
                checked={(query.city ?? 'all') === city}
                form={formId}
                variant="city"
                icon={<Icon icon={MapPin} size="sm" />}
              >
                {city === 'all' ? t('allCities') : tCities(city)}
              </ChoiceTile>
            ))}
          </div>
        </fieldset>

        <fieldset className={styles.listingsHeaderTypes}>
          <legend>
            <VisuallyHidden>{t('typeLabel')}</VisuallyHidden>
          </legend>
          <Link
            href={listingQueryHref({ ...query, types: [], page: 1 })}
            scroll={false}
            className={styles.listingsHeaderAllTypes}
            aria-current={noType ? 'true' : undefined}
          >
            <Icon icon={propertyTypeIcons.all} size="lg" />
            {tTypes('all')}
          </Link>
          {propertyTypeValues.map((type) => (
            <ChoiceTile
              key={type}
              type="checkbox"
              name="type"
              value={type}
              checked={query.types.includes(type)}
              form={formId}
              variant="type"
              icon={<Icon icon={propertyTypeIcons[type]} size="lg" />}
            >
              {tTypes(type)}
            </ChoiceTile>
          ))}
        </fieldset>
      </div>
    </section>
  );
}
