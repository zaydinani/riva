'use client';

import { BadgePercent } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { emphasis } from '@/components/ui/Heading';
import { Icon } from '@/components/ui/Icon';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import type { Locale } from '@/i18n/routing';
import type { OwnerTerms } from '@/lib/data/schemas';
import { formatPercent } from '@/lib/format';
import { ownerIntentValues, type OwnerIntent } from '@/lib/owners/ownerIntent';
import { SectionIntro } from '../SectionIntro';
import { useOwnerIntent } from '../OwnerIntent';
import styles from './OwnerHowItWorks.module.scss';

const stepKeys = ['one', 'two', 'three', 'four', 'five'] as const;

type OwnerHowItWorksProps = { fees: OwnerTerms['fees'] };

/**
 * Midnight band: a Sell / Rent out / Short stays switch, the five steps of the chosen offer and
 * the fee box. The choice is shared with the valuation form (`OwnerIntentProvider`).
 */
export function OwnerHowItWorks({ fees }: OwnerHowItWorksProps) {
  const t = useTranslations('listProperty.how');
  const locale = useLocale() as Locale;
  const { intent, setIntent } = useOwnerIntent();

  const amount: Record<OwnerIntent, string> = {
    sell: t('fee.sell.amount', { percent: formatPercent(fees.sell.percent, locale) }),
    rent: t('fee.rent.amount', { months: fees.rent.months }),
    stay: t('fee.stay.amount', { percent: formatPercent(fees.stay.percent, locale) }),
  };

  return (
    <section className={styles.ownerHow} aria-labelledby="owner-how-title">
      <div className={styles.ownerHowInner}>
        <div className={styles.ownerHowHead}>
          <SectionIntro
            eyebrow={t('eyebrow')}
            title={t.rich('title', { em: emphasis })}
            titleId="owner-how-title"
            tone="inverse"
          />
          <SegmentedControl
            label={t('switchLabel')}
            tone="inverse"
            value={intent}
            onChange={(value) => setIntent(value as OwnerIntent)}
            options={ownerIntentValues.map((value) => ({
              value,
              label: t(`modes.${value}`),
            }))}
          />
        </div>

        <div className={styles.ownerHowBody}>
          <ol className={styles.ownerHowSteps} aria-label={t('stepsLabel')}>
            {stepKeys.map((step, index) => (
              <li key={step} className={styles.ownerHowStep}>
                <span className={styles.ownerHowNumber} aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className={styles.ownerHowStepTitle}>{t(`steps.${intent}.${step}.title`)}</h3>
                  <p className={styles.ownerHowStepText}>{t(`steps.${intent}.${step}.text`)}</p>
                </div>
              </li>
            ))}
          </ol>

          <aside className={styles.ownerHowFee} aria-labelledby="owner-fee-title">
            <Icon icon={BadgePercent} size="lg" />
            <h3 id="owner-fee-title" className={styles.ownerHowFeeTitle}>
              {t('fee.title')}
            </h3>
            <p className={styles.ownerHowFeeAmount}>{amount[intent]}</p>
            <p className={styles.ownerHowFeeBasis}>{t(`fee.${intent}.basis`)}</p>
            <p className={styles.ownerHowFeeNote}>{t('fee.note')}</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
