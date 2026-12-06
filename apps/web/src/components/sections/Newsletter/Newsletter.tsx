import { useTranslations } from 'next-intl';
import { NewsletterForm } from '@/components/forms/NewsletterForm';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading, emphasis } from '@/components/ui/Heading';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import styles from './Newsletter.module.scss';

/** "Find your home in Morocco": the weekly email of new homes, then a wide photo. */
export function Newsletter() {
  const t = useTranslations('home.newsletter');

  return (
    <section className={styles.newsletter} aria-labelledby="newsletter-title">
      <div className={styles.newsletterInner}>
        <Eyebrow>{t('eyebrow')}</Eyebrow>
        <Heading as="h2" size="4xl" id="newsletter-title" className={styles.newsletterTitle}>
          {t.rich('title', { em: emphasis })}
        </Heading>
        <p className={styles.newsletterText}>{t('text')}</p>
        <NewsletterForm />
      </div>
      <div className={styles.newsletterMedia}>
        <ImagePlaceholder
          ratio="fill"
          label={t('photoLabel')}
          caption={t('photoCaption')}
          className={styles.newsletterPhoto}
        />
      </div>
    </section>
  );
}
