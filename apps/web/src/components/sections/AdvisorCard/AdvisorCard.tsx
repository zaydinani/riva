import clsx from 'clsx';
import { useTranslations } from 'next-intl';
import type { Advisor } from '@/lib/data/schemas';
import styles from './AdvisorCard.module.scss';

type AdvisorCardProps = {
  advisor: Advisor;
  /** `full` = name in serif, "Your advisor for this home", languages; `compact` = one line. */
  variant?: 'full' | 'compact';
  /** Line under the name in the full card; "Your advisor for this home" when left out. */
  roleLabel?: string;
  className?: string;
};

/** Who answers for this home: initial, name, role and languages. No photo until the team sends one. */
export function AdvisorCard({ advisor, variant = 'full', roleLabel, className }: AdvisorCardProps) {
  const t = useTranslations('property.advisor');
  const tRoles = useTranslations('advisorRoles');
  const languages = advisor.languages.map((code) => code.toUpperCase()).join(' · ');

  return (
    <div
      className={clsx(
        styles.advisorCard,
        variant === 'compact' && styles.advisorCardCompact,
        className,
      )}
    >
      <span className={styles.advisorCardInitial} aria-hidden="true">
        {advisor.name.charAt(0)}
      </span>
      <div className={styles.advisorCardText}>
        <p className={styles.advisorCardName}>{advisor.fullName}</p>
        {variant === 'full' ? (
          <>
            <p className={styles.advisorCardRole}>{roleLabel ?? t('forHome')}</p>
            <p className={styles.advisorCardLanguages}>
              <span className={styles.advisorCardHidden}>{t('languages', { languages })}</span>
              <span aria-hidden="true">{languages}</span>
            </p>
          </>
        ) : (
          <p className={styles.advisorCardRole}>
            {tRoles(advisor.role)} · {languages}
          </p>
        )}
      </div>
    </div>
  );
}
