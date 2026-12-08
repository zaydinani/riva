import { useTranslations } from 'next-intl';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading, emphasis } from '@/components/ui/Heading';
import { faqGroups, faqGroupValues } from '@/config/faq';
import styles from './FaqHero.module.scss';

/** "Questions, answered": the page's H1 and links to each group (anchors, so no script needed). */
export function FaqHero() {
  const t = useTranslations('faqPage');
  const tFaq = useTranslations('faq');

  return (
    <section className={styles.faqHero} aria-labelledby="faq-page-title">
      <div className={styles.faqHeroInner}>
        <Eyebrow dash>{t('hero.eyebrow')}</Eyebrow>
        <Heading as="h1" size="5xl" id="faq-page-title">
          {t.rich('hero.title', { em: emphasis })}
        </Heading>
        <p className={styles.faqHeroText}>{t('hero.text')}</p>
        <nav aria-label={t('hero.navLabel')}>
          <ul className={styles.faqHeroNav}>
            {faqGroupValues.map((group) => (
              <li key={group}>
                <a href={`#${group}`} className={styles.faqHeroLink}>
                  <span className={styles.faqHeroLinkTitle}>{tFaq(`${group}.title`)}</span>
                  <span className={styles.faqHeroLinkCount}>
                    {t('groupCount', { count: faqGroups[group].length })}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
