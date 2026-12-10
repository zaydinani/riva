import { useLocale, useTranslations } from 'next-intl';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading, emphasis } from '@/components/ui/Heading';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import type { Locale } from '@/i18n/routing';
import type { AgencyNumbers } from '@/lib/data/schemas';
import { formatNumber } from '@/lib/format';
import { pagePhotos } from '@/config/photos';
import { CountUp } from '@/components/ui/CountUp';
import styles from './AboutHero.module.scss';

type AboutHeroProps = { numbers: AgencyNumbers };

/** "Homes in three cities, shown honestly": the page's H1, four agency numbers, a photo. */
export function AboutHero({ numbers }: AboutHeroProps) {
  const t = useTranslations('aboutPage.hero');
  const locale = useLocale() as Locale;

  const stats = [
    // A year reads without digit grouping ("2017", not "2,017").
    { key: 'founded', value: String(numbers.founded), from: numbers.founded - 30 },
    { key: 'homesListed', value: formatNumber(numbers.homesListed, locale) },
    { key: 'cities', value: formatNumber(numbers.cities, locale) },
    { key: 'languages', value: formatNumber(numbers.languages, locale) },
  ] as const;

  return (
    <section className={styles.aboutHero} aria-labelledby="about-title">
      <div className={styles.aboutHeroInner}>
        <div className={styles.aboutHeroCopy}>
          <Eyebrow dash>{t('eyebrow')}</Eyebrow>
          <Heading as="h1" size="5xl" id="about-title">
            {t.rich('title', { em: emphasis })}
          </Heading>
          <p className={styles.aboutHeroText}>{t('text')}</p>
          <dl className={styles.aboutHeroStats} aria-label={t('numbersLabel')}>
            {stats.map((stat) => (
              <div key={stat.key} className={styles.aboutHeroStat}>
                <dt className={styles.aboutHeroStatLabel}>{t(`numbers.${stat.key}`)}</dt>
                <dd className={styles.aboutHeroStatValue}>
                  <CountUp from={'from' in stat ? stat.from : 0}>{stat.value}</CountUp>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <ImagePlaceholder
          ratio="fill"
          label={t('photoLabel')}
          photo={pagePhotos.aboutHero}
          priority
          caption={t('photoCaption')}
          className={styles.aboutHeroPhoto}
        />
      </div>
    </section>
  );
}
