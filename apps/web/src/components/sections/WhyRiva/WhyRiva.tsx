import { House } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { emphasis } from '@/components/ui/Heading';
import { Icon } from '@/components/ui/Icon';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { SectionIntro } from '../SectionIntro';
import { pagePhotos } from '@/config/photos';
import styles from './WhyRiva.module.scss';

const reasons = ['visited', 'prices', 'advisor', 'languages'] as const;

/** Midnight band: heading and photo mosaic with the "Visited by us" card; reasons 01–04. */
export function WhyRiva() {
  const t = useTranslations('home.why');

  return (
    <section className={styles.whyRiva} aria-labelledby="why-title">
      <div className={styles.whyRivaInner}>
        <div className={styles.whyRivaStart}>
          <SectionIntro
            eyebrow={t('eyebrow')}
            title={t.rich('title', { em: emphasis })}
            titleId="why-title"
            tone="inverse"
          />
          <div className={styles.whyRivaMosaic}>
            <ImagePlaceholder
              ratio="fill"
              tone="dark"
              label={t('photos.bathroom')}
              photo={pagePhotos.whyRiva.bathroom}
              caption={t('photos.bathroomCaption')}
              className={styles.whyRivaPhotoTall}
            />
            <ImagePlaceholder
              ratio="fill"
              tone="dark"
              label={t('photos.terrace')}
              photo={pagePhotos.whyRiva.terrace}
              caption={t('photos.terraceCaption')}
            />
            <ImagePlaceholder
              ratio="fill"
              tone="dark"
              label={t('photos.living')}
              photo={pagePhotos.whyRiva.living}
              caption={t('photos.livingCaption')}
            />
            <div className={styles.whyRivaCard}>
              <div className={styles.whyRivaCardHead}>
                <Icon icon={House} size="xl" />
                <p className={styles.whyRivaCardLines}>
                  {t('cardLine1')}
                  <br />
                  {t('cardLine2')}
                </p>
              </div>
              <span className={styles.whyRivaCardRule} aria-hidden="true" />
              <p className={styles.whyRivaCardText}>{t('cardText')}</p>
            </div>
          </div>
        </div>

        <ol className={styles.whyRivaReasons}>
          {reasons.map((reason, index) => (
            <li key={reason} className={styles.whyRivaReason}>
              <span className={styles.whyRivaNumber} aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className={styles.whyRivaReasonTitle}>{t(`reasons.${reason}.title`)}</h3>
                <p className={styles.whyRivaReasonText}>{t(`reasons.${reason}.text`)}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
