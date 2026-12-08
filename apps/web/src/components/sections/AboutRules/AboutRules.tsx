import { Check, X, type LucideIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { emphasis } from '@/components/ui/Heading';
import { Icon } from '@/components/ui/Icon';
import { SectionIntro } from '../SectionIntro';
import styles from './AboutRules.module.scss';

const groups: { key: 'always' | 'never'; icon: LucideIcon; items: readonly string[] }[] = [
  { key: 'always', icon: Check, items: ['visit', 'measure', 'fees', 'reply'] },
  { key: 'never', icon: X, items: ['fake', 'pressure', 'hidden', 'keys'] },
];

/** Midnight band: what the agency always does and never does, four lines each. */
export function AboutRules() {
  const t = useTranslations('aboutPage.rules');
  return (
    <section className={styles.aboutRules} aria-labelledby="about-rules-title">
      <div className={styles.aboutRulesInner}>
        <SectionIntro
          eyebrow={t('eyebrow')}
          title={t.rich('title', { em: emphasis })}
          titleId="about-rules-title"
          tone="inverse"
        />
        <div className={styles.aboutRulesGroups}>
          {groups.map(({ key, icon, items }) => (
            <div key={key} className={styles.aboutRulesGroup}>
              <h3 id={`about-rules-${key}`} className={styles.aboutRulesGroupTitle}>
                {t(key)}
              </h3>
              <ul className={styles.aboutRulesList} aria-labelledby={`about-rules-${key}`}>
                {items.map((item) => (
                  <li key={item} className={styles.aboutRulesItem}>
                    <Icon icon={icon} size="sm" className={styles.aboutRulesIcon} />
                    {t(`${key}Items.${item}` as never)}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
