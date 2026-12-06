import { ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Accordion } from '@/components/ui/Accordion';
import { emphasis } from '@/components/ui/Heading';
import { Icon } from '@/components/ui/Icon';
import { Link } from '@/i18n/navigation';
import { SectionIntro } from '../SectionIntro';
import styles from './HomeFaq.module.scss';

export const homeFaqKeys = ['fees', 'foreigners', 'lease', 'stay', 'owners'] as const;

/** Five common questions, one open at a time, and a link to the full FAQ. */
export function HomeFaq() {
  const t = useTranslations('home.faq');

  return (
    <section className={styles.homeFaq} aria-labelledby="faq-title">
      <div className={styles.homeFaqInner}>
        <SectionIntro
          eyebrow={t('eyebrow')}
          title={t.rich('title', { em: emphasis })}
          titleId="faq-title"
          text={t('intro')}
          className={styles.homeFaqIntro}
          action={
            <Link href="/faq" className={styles.homeFaqAll}>
              {t('all')}
              <Icon icon={ArrowRight} size="sm" mirrorInRtl />
            </Link>
          }
        />
        <Accordion
          exclusive
          defaultOpenId="faq-fees"
          items={homeFaqKeys.map((key) => ({
            id: `faq-${key}`,
            title: t(`items.${key}.question`),
            content: <p>{t(`items.${key}.answer`)}</p>,
          }))}
        />
      </div>
    </section>
  );
}
