import { useTranslations } from 'next-intl';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading, emphasis } from '@/components/ui/Heading';
import styles from './HomeRequestIntro.module.scss';

const howSteps = ['one', 'two', 'three', 'four'] as const;

/**
 * Start side of "Find me a home": the page's H1 and what the request is for, the four steps of
 * how it works, and the founder's quote (a placeholder until the agency gives its own).
 */
export function HomeRequestIntro() {
  const t = useTranslations('findHome.intro');
  return (
    <div className={styles.homeRequestIntro}>
      <div className={styles.homeRequestIntroHead}>
        <Eyebrow dash>{t('eyebrow')}</Eyebrow>
        <Heading as="h1" size="5xl">
          {t.rich('title', { em: emphasis })}
        </Heading>
        <p className={styles.homeRequestIntroText}>{t('text')}</p>
      </div>

      <section aria-labelledby="how-title">
        <h2 id="how-title" className={styles.homeRequestIntroHowTitle}>
          {t('howTitle')}
        </h2>
        <ol className={styles.homeRequestIntroSteps}>
          {howSteps.map((step, index) => (
            <li key={step} className={styles.homeRequestIntroStep}>
              <span className={styles.homeRequestIntroNumber} aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className={styles.homeRequestIntroStepTitle}>{t(`how.${step}.title`)}</h3>
                <p className={styles.homeRequestIntroStepText}>{t(`how.${step}.text`)}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <figure className={styles.homeRequestIntroQuote}>
        <blockquote className={styles.homeRequestIntroQuoteText}>
          <p>{t('quote')}</p>
        </blockquote>
        <figcaption className={styles.homeRequestIntroQuoteBy}>
          <span className={styles.homeRequestIntroQuoteName}>{t('quoteName')}</span>
          {t('quoteRole')}
        </figcaption>
      </figure>
    </div>
  );
}
