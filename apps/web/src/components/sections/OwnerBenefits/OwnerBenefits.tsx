import { Camera, FileText, Languages, MessageCircle, Ruler, UserCheck } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { emphasis } from '@/components/ui/Heading';
import { Icon } from '@/components/ui/Icon';
import { SectionIntro } from '../SectionIntro';
import styles from './OwnerBenefits.module.scss';

const benefits = [
  { key: 'photos', icon: Camera },
  { key: 'floorPlans', icon: Ruler },
  { key: 'visits', icon: UserCheck },
  { key: 'prices', icon: FileText },
  { key: 'languages', icon: Languages },
  { key: 'advisor', icon: MessageCircle },
] as const;

/** "What you get": six cards, each an icon, a title and one line. */
export function OwnerBenefits() {
  const t = useTranslations('listProperty.benefits');
  return (
    <section className={styles.ownerBenefits} aria-labelledby="owner-benefits-title">
      <div className={styles.ownerBenefitsInner}>
        <SectionIntro
          eyebrow={t('eyebrow')}
          title={t.rich('title', { em: emphasis })}
          titleId="owner-benefits-title"
        />
        <ul className={styles.ownerBenefitsList}>
          {benefits.map(({ key, icon }) => (
            <li key={key} className={styles.ownerBenefitsCard}>
              <span className={styles.ownerBenefitsIcon}>
                <Icon icon={icon} size="lg" />
              </span>
              <h3 className={styles.ownerBenefitsTitle}>{t(`items.${key}.title`)}</h3>
              <p className={styles.ownerBenefitsText}>{t(`items.${key}.text`)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
