import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { emphasis } from '@/components/ui/Heading';
import { SectionIntro } from '../SectionIntro';
import styles from './OwnerValuation.module.scss';

type OwnerValuationProps = {
  /** `id` the hero's button scrolls to. */
  id: string;
  /** Hours within which an advisor calls back. */
  callbackHours: number;
  /** The valuation form. */
  children: ReactNode;
};

/** "What is your home worth?": what the valuation is on the start side, the form beside it. */
export function OwnerValuation({ id, callbackHours, children }: OwnerValuationProps) {
  const t = useTranslations('listProperty.valuation');
  return (
    <section id={id} className={styles.ownerValuation} aria-labelledby="owner-valuation-title">
      <div className={styles.ownerValuationInner}>
        <SectionIntro
          eyebrow={t('eyebrow')}
          title={t.rich('title', { em: emphasis })}
          titleId="owner-valuation-title"
          text={t('text', { hours: callbackHours })}
          className={styles.ownerValuationIntro}
        />
        <div className={styles.ownerValuationForm}>{children}</div>
      </div>
    </section>
  );
}
