import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { use } from 'react';
import { brand } from '@/brand.config';
import type { Locale } from '@/i18n/routing';
import styles from './page.module.scss';

type HomePageProps = {
  params: Promise<{ locale: Locale }>;
};

/** Temporary page that shows the brand, fonts and direction. Replaced by Home in step 5. */
export default function HomePage({ params }: HomePageProps) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations('setup');
  const { shoreline } = brand.identity;

  return (
    <main className={styles.setupPage}>
      <p className={styles.setupPageEyebrow}>{t('eyebrow')}</p>
      <h1 className={styles.setupPageTitle}>
        {t.rich('title', { em: (chunks) => <em>{chunks}</em> })}
      </h1>
      <p className={styles.setupPageBody}>{t('body')}</p>
      <svg
        className={styles.setupPageShoreline}
        viewBox={shoreline.viewBox}
        aria-hidden="true"
        focusable="false"
      >
        <path d={shoreline.path} />
      </svg>
    </main>
  );
}
