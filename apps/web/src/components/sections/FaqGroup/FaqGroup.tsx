import { useTranslations } from 'next-intl';
import { Accordion } from '@/components/ui/Accordion';
import { Heading } from '@/components/ui/Heading';
import { faqGroups, type FaqGroup as Group } from '@/config/faq';
import styles from './FaqGroup.module.scss';

type FaqGroupProps = { group: Group };

/**
 * One group of questions (Buying, Renting, Short stays, Owners) with its anchor. Answers stay in
 * the page (closed <details>), so search engines and the FAQ JSON-LD read the same texts.
 */
export function FaqGroup({ group }: FaqGroupProps) {
  const t = useTranslations('faq');
  const titleId = `faq-${group}-title`;
  return (
    <section id={group} className={styles.faqGroup} aria-labelledby={titleId}>
      <div className={styles.faqGroupInner}>
        <Heading as="h2" size="3xl" id={titleId} className={styles.faqGroupTitle}>
          {t(`${group}.title`)}
        </Heading>
        <Accordion
          items={faqGroups[group].map((key) => ({
            id: `faq-${group}-${key}`,
            // The keys come from config and the texts are typed per group: read them loosely.
            title: t(`${group}.items.${key}.question` as never),
            content: <p>{t(`${group}.items.${key}.answer` as never)}</p>,
          }))}
        />
      </div>
    </section>
  );
}
