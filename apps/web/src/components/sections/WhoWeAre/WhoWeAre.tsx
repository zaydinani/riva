import { ArrowRight } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { Icon } from '@/components/ui/Icon';
import { emphasis } from '@/components/ui/Heading';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import type { AgencyNumbers } from '@/lib/data/schemas';
import { formatNumber } from '@/lib/format';
import { SectionIntro } from '../SectionIntro';
import { pagePhotos } from '@/config/photos';
import { CountUp } from '@/components/ui/CountUp';
import styles from './WhoWeAre.module.scss';

type WhoWeAreProps = { numbers: AgencyNumbers };

/** "Who we are": the agency in one paragraph, four numbers and the team photo. */
export function WhoWeAre({ numbers }: WhoWeAreProps) {
  const t = useTranslations('home.who');
  const locale = useLocale() as Locale;

  const stats = [
    // A year reads without digit grouping ("2017", not "2,017").
    { key: 'founded', value: String(numbers.founded), from: numbers.founded - 30 },
    { key: 'homesListed', value: formatNumber(numbers.homesListed, locale) },
    { key: 'viewingDays', value: formatNumber(numbers.viewingDaysPerWeek, locale) },
    { key: 'languages', value: formatNumber(numbers.languages, locale) },
  ] as const;

  return (
    <section className={styles.whoWeAre} aria-labelledby="who-title">
      <div className={styles.whoWeAreInner}>
        <div className={styles.whoWeAreCopy}>
          <SectionIntro
            eyebrow={t('eyebrow')}
            title={t.rich('title', { em: emphasis })}
            titleId="who-title"
            text={t('body')}
          />
          <dl className={styles.whoWeAreStats}>
            {stats.map((stat) => (
              <div key={stat.key} className={styles.whoWeAreStat}>
                <dt className={styles.whoWeAreStatLabel}>{t(stat.key)}</dt>
                <dd className={styles.whoWeAreStatValue}>
                  <CountUp from={'from' in stat ? stat.from : 0}>{stat.value}</CountUp>
                </dd>
              </div>
            ))}
          </dl>
          <Link href="/about#team" className={styles.whoWeAreLink}>
            {t('team')}
            <Icon icon={ArrowRight} size="sm" mirrorInRtl />
          </Link>
        </div>

        <figure className={styles.whoWeAreFigure}>
          <ImagePlaceholder
            ratio="fill"
            label={t('photoLabel')}
            photo={pagePhotos.whoWeAre}
            caption={t('photoCaption')}
            className={styles.whoWeArePhoto}
          />
          <figcaption className={styles.whoWeAreNames}>{t('names')}</figcaption>
        </figure>
      </div>
    </section>
  );
}
