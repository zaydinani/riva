'use client';

import { useLocale, useTranslations } from 'next-intl';
import type { Locale } from '@/i18n/routing';
import { homeRequestSteps, readAmount, type HomeRequestStep } from '@/lib/forms/homeRequestRules';
import { formatMoney } from '@/lib/format/money';
import styles from './HomeRequestReview.module.scss';

type HomeRequestReviewProps = {
  /** The answers as the form holds them when the visitor reaches the review. */
  data: FormData;
  onEdit: (step: HomeRequestStep) => void;
};

/** Every answer, grouped by step, with a way back to each step before sending. */
export function HomeRequestReview({ data, onEdit }: HomeRequestReviewProps) {
  const t = useTranslations('findHome.form');
  const tTypes = useTranslations('propertyTypes');
  const tCities = useTranslations('cities');
  const tFeatures = useTranslations('features');
  const locale = useLocale() as Locale;

  const one = (key: string) => String(data.get(key) ?? '').trim();
  const all = (key: string) => data.getAll(key).map(String);
  const list = (values: string[], label: (value: string) => string, empty: string) =>
    values.length ? values.map(label).join(', ') : empty;

  const mode = one('mode') as 'buy' | 'rent' | 'stay';
  const bedrooms = one('bedrooms');
  const min = readAmount(one('minBudget'));
  const max = readAmount(one('maxBudget'));
  const money = (value: number) => formatMoney(value, locale);
  const budget =
    min !== undefined && max !== undefined
      ? t('budgetRange', { min: money(min), max: money(max) })
      : min !== undefined
        ? t('budgetFrom', { min: money(min) })
        : max !== undefined
          ? t('budgetUpTo', { max: money(max) })
          : t('noLimit');

  const rows: Record<HomeRequestStep, [string, string][]> = {
    what: [
      [t('mode'), mode ? t(`modes.${mode}`) : ''],
      [t('types'), list(all('types'), (type) => tTypes(type as 'villa'), t('any'))],
      [
        t('bedrooms'),
        bedrooms ? t('bedroomsAtLeast', { count: Number(bedrooms) }) : t('bedroomsAny'),
      ],
    ],
    where: [
      [t('cities'), list(all('cities'), (city) => tCities(city as 'tangier'), '')],
      [mode ? t(`budget.${mode}`) : t('budget.buy'), budget],
      [t('mustHaves'), list(all('mustHaves'), (item) => tFeatures(item as 'pool'), t('none'))],
      [t('timing'), one('timing') ? t(`timings.${one('timing') as 'now'}`) : ''],
    ],
    contact: [
      [t('name'), one('name')],
      [t('phone'), one('phone')],
      [t('email'), one('email') || t('notGiven')],
      [t('language'), t(`languages.${(one('language') || locale) as 'en'}`)],
      ...(one('notes') ? ([[t('notes'), one('notes')]] as [string, string][]) : []),
      [
        t('reviewNewListings'),
        data.get('newListings') === 'on' ? t('newListingsYes') : t('newListingsNo'),
      ],
    ],
  };

  return (
    <div className={styles.homeRequestReview}>
      <p className={styles.homeRequestReviewText}>{t('reviewText')}</p>
      {homeRequestSteps.map((step) => (
        <section
          key={step}
          className={styles.homeRequestReviewGroup}
          aria-label={t(`steps.${step}`)}
        >
          <div className={styles.homeRequestReviewHead}>
            <h3 className={styles.homeRequestReviewTitle}>{t(`steps.${step}`)}</h3>
            <button
              type="button"
              className={styles.homeRequestReviewEdit}
              aria-label={t('editStep', { step: t(`steps.${step}`) })}
              onClick={() => onEdit(step)}
            >
              {t('edit')}
            </button>
          </div>
          <dl className={styles.homeRequestReviewList}>
            {rows[step].map(([label, value]) => (
              <div key={label} className={styles.homeRequestReviewRow}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  );
}
