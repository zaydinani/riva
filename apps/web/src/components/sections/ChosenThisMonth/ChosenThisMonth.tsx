'use client';

import clsx from 'clsx';
import { ArrowRight } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { FloorPlan } from '@/components/ui/FloorPlan';
import { floorPlanFor } from '@/lib/floorPlan/layout';
import { emphasis } from '@/components/ui/Heading';
import { Icon } from '@/components/ui/Icon';
import { Price } from '@/components/ui/Price';
import { StatusTag } from '@/components/ui/StatusTag';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { listingHref, localize } from '@/lib/data/listingText';
import type { Listing } from '@/lib/data/schemas';
import { formatArea } from '@/lib/format';
import { SectionIntro } from '../SectionIntro';
import styles from './ChosenThisMonth.module.scss';

type ChosenThisMonthProps = { listings: Listing[] };

/**
 * "Chosen this month": featured homes as toggle rows (`aria-pressed`) beside a panel with the
 * chosen home's facts, price and floor plans. The panel is announced politely when it changes.
 */
export function ChosenThisMonth({ listings }: ChosenThisMonthProps) {
  const t = useTranslations('home.chosen');
  const tTypes = useTranslations('propertyTypes');
  const tCities = useTranslations('cities');
  const tModes = useTranslations('listingModes');
  const tUnits = useTranslations('units');
  const tLevels = useTranslations('levels');
  const locale = useLocale() as Locale;
  const [activeId, setActiveId] = useState(listings[0]?.id);
  const home = listings.find((listing) => listing.id === activeId);

  if (!home) return null;

  const facts = [
    { label: t('surface'), value: formatArea(home.area, locale) },
    { label: t('bedroomsLabel'), value: String(home.bedrooms) },
    { label: t('bathroomsLabel'), value: String(home.bathrooms) },
    home.outside
      ? { label: t('outside'), value: localize(home.outside, locale) }
      : { label: t('furnished'), value: home.features.includes('furnished') ? t('yes') : t('no') },
  ];

  return (
    <section className={styles.chosen} aria-labelledby="chosen-title">
      <div className={styles.chosenInner}>
        <div className={styles.chosenStart}>
          <SectionIntro
            eyebrow={t('eyebrow')}
            title={t.rich('title', { em: emphasis })}
            titleId="chosen-title"
            text={t('intro')}
          />
          <div role="group" aria-label={t('rowsLabel')} className={styles.chosenRows}>
            {listings.map((listing) => {
              const isActive = listing.id === home.id;
              return (
                <button
                  key={listing.id}
                  type="button"
                  className={clsx(styles.chosenRow, isActive && styles.chosenRowActive)}
                  aria-pressed={isActive}
                  aria-controls="chosen-panel"
                  onClick={() => setActiveId(listing.id)}
                >
                  <span className={styles.chosenRowName}>
                    {tTypes(listing.type)} · {tCities(listing.city)}
                  </span>
                  <span className={styles.chosenRowBeds}>
                    {tUnits('bedrooms', { count: listing.bedrooms })}
                  </span>
                  <span className={styles.chosenRowArea}>{formatArea(listing.area, locale)}</span>
                  <Icon icon={ArrowRight} size="sm" mirrorInRtl />
                </button>
              );
            })}
          </div>
          <Link
            href={{ pathname: '/properties', query: { mode: 'buy' } }}
            className={styles.chosenAll}
          >
            {t('all')}
            <Icon icon={ArrowRight} size="sm" mirrorInRtl />
          </Link>
        </div>

        <div className={styles.chosenPanel} id="chosen-panel" aria-live="polite">
          <div className={styles.chosenBody}>
            <p className={styles.chosenWhere}>
              {t('where', { city: tCities(home.city), mode: tModes(home.mode) })}
            </p>
            <h3 className={styles.chosenTitle}>{localize(home.title, locale)}</h3>
            <StatusTag status={home.status} className={styles.chosenStatus} />
            <dl className={styles.chosenFacts}>
              {facts.map((fact) => (
                <div key={fact.label} className={styles.chosenFact}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
            <p className={styles.chosenPriceLabel}>{t('price')}</p>
            <Price
              amount={home.price}
              period={home.mode === 'rent' ? 'month' : undefined}
              size="lg"
            />
            <div className={styles.chosenActions}>
              <Button href={`${listingHref(home)}#viewing`}>{t('bookViewing')}</Button>
              <Button href={listingHref(home)} variant="outline">
                {t('seeHome')}
              </Button>
            </div>
          </div>
          {home.floorPlans.length > 0 && (
            <ul className={styles.chosenPlans}>
              {home.floorPlans.map((plan, index) => (
                <li key={plan.level} className={styles.chosenPlan}>
                  <div className={styles.chosenPlanFrame}>
                    <FloorPlan
                      label={t('plan', { name: tLevels(plan.level) })}
                      plan={floorPlanFor(home, index)}
                    />
                  </div>
                  <span className={styles.chosenPlanName} aria-hidden="true">
                    {tLevels(plan.level)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
