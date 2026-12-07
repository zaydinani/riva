import { Check } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { emphasis } from '@/components/ui/Heading';
import { Icon } from '@/components/ui/Icon';
import type { Locale } from '@/i18n/routing';
import { formatMoney } from '@/lib/format';
import { PropertyBlock } from '../PropertyBlock';
import styles from './CancellationPolicy.module.scss';

type CancellationPolicyProps = {
  /** Deposit held on arrival, whole dirhams (0 = none). */
  deposit: number;
};

/** "If your plans change": the agency's cancellation terms for short stays, and the deposit. */
export function CancellationPolicy({ deposit }: CancellationPolicyProps) {
  const t = useTranslations('property.cancellation');
  const locale = useLocale() as Locale;
  const lines = [t('free'), t('half'), t('late')];
  if (deposit > 0) lines.push(t('deposit', { amount: formatMoney(deposit, locale) }));

  return (
    <PropertyBlock titleId="cancellation-title" title={t.rich('title', { em: emphasis })}>
      <ul className={styles.cancellationPolicy}>
        {lines.map((line) => (
          <li key={line} className={styles.cancellationPolicyItem}>
            <Icon icon={Check} size="sm" className={styles.cancellationPolicyIcon} />
            <span>{line}</span>
          </li>
        ))}
      </ul>
    </PropertyBlock>
  );
}
