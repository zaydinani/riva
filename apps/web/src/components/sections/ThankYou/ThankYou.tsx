import { ArrowRight, MessageCircle } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading, emphasis } from '@/components/ui/Heading';
import { Icon } from '@/components/ui/Icon';
import { Shoreline } from '@/components/ui/Shoreline';
import type { ThankYouForm } from '@/config/thankYou';
import styles from './ThankYou.module.scss';

type ThankYouProps = {
  form: ThankYouForm;
  /** wa.me link with the follow-up message already written. */
  whatsappHref: string;
};

/** Shared success page: what was sent, the three next steps, WhatsApp and the way back. */
export function ThankYou({ form, whatsappHref }: ThankYouProps) {
  const t = useTranslations('thankYouPage');
  const steps = ['one', 'two', 'three'] as const;

  return (
    <section className={styles.thankYou} aria-labelledby="thank-you-title">
      <div className={styles.thankYouInner}>
        <Shoreline variant="divider" animate className={styles.thankYouLine} />
        <Eyebrow dash>{t('eyebrow')}</Eyebrow>
        <Heading as="h1" size="5xl" id="thank-you-title">
          {t.rich(`forms.${form}.title`, { em: emphasis })}
        </Heading>
        <p className={styles.thankYouText}>{t(`forms.${form}.text`)}</p>
        <h2 className={styles.thankYouNext}>{t('next')}</h2>
        <ol className={styles.thankYouSteps}>
          {steps.map((step, index) => (
            <li key={step} className={styles.thankYouStep}>
              <span className={styles.thankYouNumber} aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span>{t(`forms.${form}.steps.${step}`)}</span>
            </li>
          ))}
        </ol>
        <div className={styles.thankYouActions}>
          <Button href={whatsappHref} iconStart={<Icon icon={MessageCircle} />}>
            {t('whatsapp')}
          </Button>
          <Button
            href="/properties"
            variant="outline"
            iconEnd={<Icon icon={ArrowRight} mirrorInRtl />}
          >
            {t('browse')}
          </Button>
        </div>
      </div>
    </section>
  );
}
