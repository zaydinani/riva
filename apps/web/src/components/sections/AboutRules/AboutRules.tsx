import {
  Camera,
  Check,
  EyeOff,
  ImageOff,
  KeyRound,
  MessageCircle,
  PenOff,
  ReceiptText,
  Ruler,
  X,
  type LucideIcon,
} from 'lucide-react';
import { useTranslations } from 'next-intl';
import { emphasis } from '@/components/ui/Heading';
import { Icon } from '@/components/ui/Icon';
import { SectionIntro } from '../SectionIntro';
import styles from './AboutRules.module.scss';

type Rule = { key: string; icon: LucideIcon };

const groups: { key: 'always' | 'never'; icon: LucideIcon; items: readonly Rule[] }[] = [
  {
    key: 'always',
    icon: Check,
    items: [
      { key: 'visit', icon: Camera },
      { key: 'measure', icon: Ruler },
      { key: 'fees', icon: ReceiptText },
      { key: 'reply', icon: MessageCircle },
    ],
  },
  {
    key: 'never',
    icon: X,
    items: [
      { key: 'fake', icon: ImageOff },
      { key: 'pressure', icon: PenOff },
      { key: 'hidden', icon: EyeOff },
      { key: 'keys', icon: KeyRound },
    ],
  },
];

/**
 * Midnight band: what the agency always does and never does, four lines each, each with its own
 * icon (the group's tick or cross sits by its title).
 */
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
                <Icon icon={icon} size="md" className={styles.aboutRulesGroupIcon} />
                {t(key)}
              </h3>
              <ul className={styles.aboutRulesList} aria-labelledby={`about-rules-${key}`}>
                {items.map((item) => (
                  <li key={item.key} className={styles.aboutRulesItem}>
                    <span className={styles.aboutRulesIcon}>
                      <Icon icon={item.icon} size="sm" />
                    </span>
                    {t(`${key}Items.${item.key}` as never)}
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
