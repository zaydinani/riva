import { ArrowRight, MessageCircle } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/Button';
import { Heading, emphasis } from '@/components/ui/Heading';
import { Icon } from '@/components/ui/Icon';
import styles from './FaqCta.module.scss';

type FaqCtaProps = {
  /** wa.me link with the question already started. */
  whatsappHref: string;
};

/** End of the FAQ (midnight band): ask on WhatsApp, or let us search with "Find me a home". */
export function FaqCta({ whatsappHref }: FaqCtaProps) {
  const t = useTranslations('faqPage.cta');
  return (
    <section className={styles.faqCta} aria-labelledby="faq-cta-title">
      <div className={styles.faqCtaInner}>
        <Heading as="h2" size="3xl" tone="inverse" id="faq-cta-title">
          {t.rich('title', { em: emphasis })}
        </Heading>
        <p className={styles.faqCtaText}>{t('text')}</p>
        <div className={styles.faqCtaActions}>
          <Button href={whatsappHref} variant="inverse" iconStart={<Icon icon={MessageCircle} />}>
            {t('whatsapp')}
          </Button>
          <Button
            href="/find-a-home"
            variant="outlineInverse"
            iconEnd={<Icon icon={ArrowRight} mirrorInRtl />}
          >
            {t('findHome')}
          </Button>
        </div>
      </div>
    </section>
  );
}
