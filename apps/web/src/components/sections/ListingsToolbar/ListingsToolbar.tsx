import clsx from 'clsx';
import { LayoutGrid, Map } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { FilterField } from '@/components/forms/FilterField';
import { RemovableChip } from '@/components/ui/FilterChip';
import { Icon } from '@/components/ui/Icon';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import {
  countActiveFilters,
  listingQueryHref,
  listingSortValues,
  toggleValue,
  type ListingQuery,
} from '@/lib/data/listingQuery';
import { formatArea, formatMoney } from '@/lib/format';
import styles from './ListingsToolbar.module.scss';

type ListingsToolbarProps = {
  query: ListingQuery;
  /** Homes matching the filters. */
  total: number;
  formId: string;
};

type Chip = { key: string; label: string; href: string };

/**
 * Above the results: how many homes match (announced to screen readers when it changes), the
 * active filters as removable chips, the sort and the grid / map switch.
 */
export function ListingsToolbar({ query, total, formId }: ListingsToolbarProps) {
  const t = useTranslations('properties');
  const tCities = useTranslations('cities');
  const tTypes = useTranslations('propertyTypes');
  const tFeatures = useTranslations('features');
  const locale = useLocale() as Locale;

  const without = (change: Partial<ListingQuery>) =>
    listingQueryHref({ ...query, ...change, page: 1 });
  const range = (
    min: number | undefined,
    max: number | undefined,
    show: (value: number) => string,
  ) =>
    min !== undefined && max !== undefined
      ? t('chips.between', { min: show(min), max: show(max) })
      : min !== undefined
        ? t('chips.from', { min: show(min) })
        : t('chips.upTo', { max: show(max ?? 0) });

  const chips: Chip[] = [
    ...(query.city
      ? [{ key: 'city', label: tCities(query.city), href: without({ city: undefined }) }]
      : []),
    ...query.types.map((type) => ({
      key: `type-${type}`,
      label: tTypes(type),
      href: without({ types: toggleValue(query.types, type) }),
    })),
    ...(query.minPrice !== undefined || query.maxPrice !== undefined
      ? [
          {
            key: 'price',
            label: range(query.minPrice, query.maxPrice, (value) => formatMoney(value, locale)),
            href: without({ minPrice: undefined, maxPrice: undefined }),
          },
        ]
      : []),
    ...(query.beds
      ? [
          {
            key: 'beds',
            label: t('chips.beds', { count: query.beds }),
            href: without({ beds: undefined }),
          },
        ]
      : []),
    ...(query.baths
      ? [
          {
            key: 'baths',
            label: t('chips.baths', { count: query.baths }),
            href: without({ baths: undefined }),
          },
        ]
      : []),
    ...(query.minArea !== undefined || query.maxArea !== undefined
      ? [
          {
            key: 'area',
            label: range(query.minArea, query.maxArea, (value) => formatArea(value, locale)),
            href: without({ minArea: undefined, maxArea: undefined }),
          },
        ]
      : []),
    ...query.features.map((feature) => ({
      key: `feature-${feature}`,
      label: tFeatures(feature),
      href: without({ features: toggleValue(query.features, feature) }),
    })),
    ...(query.listed
      ? [
          {
            key: 'listed',
            label: t('chips.listed', { days: query.listed }),
            href: without({ listed: undefined }),
          },
        ]
      : []),
    ...(query.hideOffer
      ? [{ key: 'hideOffer', label: t('chips.hideOffer'), href: without({ hideOffer: false }) }]
      : []),
  ];

  const filtered = countActiveFilters(query) > 0;
  const views = [
    { view: 'grid', icon: LayoutGrid, label: t('results.grid') },
    { view: 'map', icon: Map, label: t('results.map') },
  ] as const;

  return (
    <div className={styles.listingsToolbar}>
      <div className={styles.listingsToolbarSummary}>
        {/* A status region: the new count is read out after each change of filter. */}
        <div role="status">
          <p className={styles.listingsToolbarTitle}>
            {filtered
              ? t('results.matches', { count: total })
              : t(`results.total.${query.mode ?? 'all'}`, { count: total })}
          </p>
          <p className={styles.listingsToolbarSub}>
            {filtered
              ? t('results.subFiltered', { sort: t(`results.sortInline.${query.sort}`) })
              : t('results.subAll')}
          </p>
        </div>
        {chips.length > 0 && (
          <ul className={styles.listingsToolbarChips} aria-label={t('chips.label')}>
            {chips.map((chip) => (
              <li key={chip.key}>
                <RemovableChip label={chip.label} href={chip.href} />
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className={styles.listingsToolbarControls}>
        <FilterField
          kind="select"
          name="sort"
          label={t('results.sortLabel')}
          layout="inline"
          value={query.sort}
          options={listingSortValues.map((sort) => ({
            value: sort,
            label: t(`results.sort.${sort}`),
          }))}
          form={formId}
          className={styles.listingsToolbarSort}
        />
        <div role="group" aria-label={t('results.view')} className={styles.listingsToolbarViews}>
          {views.map(({ view, icon, label }) => (
            <Link
              key={view}
              href={listingQueryHref({ ...query, view })}
              scroll={false}
              aria-label={label}
              aria-current={query.view === view ? 'true' : undefined}
              className={clsx(
                styles.listingsToolbarView,
                query.view === view && styles.listingsToolbarViewIsOn,
              )}
            >
              <Icon icon={icon} />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
