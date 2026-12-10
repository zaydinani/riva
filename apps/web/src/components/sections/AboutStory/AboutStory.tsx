import { useTranslations } from 'next-intl';
import { emphasis } from '@/components/ui/Heading';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { SectionIntro } from '../SectionIntro';
import { pagePhotos } from '@/config/photos';
import styles from './AboutStory.module.scss';

const paragraphs = ['one', 'two', 'three'] as const;

/** "Started on one street": how the agency began, signed by the founder, with a photo. */
export function AboutStory() {
  const t = useTranslations('aboutPage.story');
  return (
    <section className={styles.aboutStory} aria-labelledby="about-story-title">
      <div className={styles.aboutStoryInner}>
        <ImagePlaceholder
          ratio="4:3"
          label={t('photoLabel')}
          caption={t('photoCaption')}
          photo={pagePhotos.aboutStory}
        />
        <div className={styles.aboutStoryCopy}>
          <SectionIntro
            eyebrow={t('eyebrow')}
            title={t.rich('title', { em: emphasis })}
            titleId="about-story-title"
          />
          {paragraphs.map((key) => (
            <p key={key} className={styles.aboutStoryText}>
              {t(`paragraphs.${key}`)}
            </p>
          ))}
          <p className={styles.aboutStorySignature}>{t('signature')}</p>
        </div>
      </div>
    </section>
  );
}
