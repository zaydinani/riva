import { ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Accordion } from '@/components/ui/Accordion';
import { emphasis } from '@/components/ui/Heading';
import { Icon } from '@/components/ui/Icon';
import { Link } from '@/i18n/navigation';
import { SectionIntro } from '../SectionIntro';
import styles from './OwnerFaq.module.scss';

/** The owners' questions; the same texts (`faq.owners`) make the Owners group of the FAQ page. */
export const ownerFaqKeys = [
  'exclusive',
  'fee',
  'documents',
  'abroad',
  'ownUse',
  'photos',
] as const;

/** Owner FAQ: one question open at a time, and a link to every question. */
export function OwnerFaq() {
  const t = useTranslations('listProperty.faq');
  const tFaq = useTranslations('faq.owners.items');

  return (
    <section className={styles.ownerFaq} aria-labelledby="owner-faq-title">
      <div className={styles.ownerFaqInner}>
        <SectionIntro
          eyebrow={t('eyebrow')}
          title={t.rich('title', { em: emphasis })}
          titleId="owner-faq-title"
          className={styles.ownerFaqIntro}
          action={
            <Link href="/faq" className={styles.ownerFaqAll}>
              {t('all')}
              <Icon icon={ArrowRight} size="sm" mirrorInRtl />
            </Link>
          }
        />
        <Accordion
          exclusive
          defaultOpenId="owner-faq-exclusive"
          items={ownerFaqKeys.map((key) => ({
            id: `owner-faq-${key}`,
            title: tFaq(`${key}.question`),
            content: <p>{tFaq(`${key}.answer`)}</p>,
          }))}
        />
      </div>
    </section>
  );
}
