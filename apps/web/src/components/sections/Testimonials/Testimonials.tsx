import { useTranslations } from 'next-intl';
import { emphasis } from '@/components/ui/Heading';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { reviewPhotos } from '@/config/photos';
import { SectionIntro } from '../SectionIntro';
import styles from './Testimonials.module.scss';

// Placeholder reviews (invented, flagged in the docs): replace before going live.
const reviews = ['nadia', 'mehdi', 'khadija', 'youssef', 'imane', 'hamza'] as const;
const rating = 5;
const star = 'M12 2 L15 9 L22 9.5 L16.5 14 L18.5 21 L12 17 L5.5 21 L7.5 14 L2 9.5 L9 9 Z';

/** Six reviews in two columns beside a sticky introduction. */
export function Testimonials() {
  const t = useTranslations('home.testimonials');

  return (
    <section className={styles.testimonials} aria-labelledby="testimonials-title">
      <div className={styles.testimonialsInner}>
        <SectionIntro
          eyebrow={t('eyebrow')}
          title={t.rich('title', { em: emphasis })}
          titleId="testimonials-title"
          text={t('intro')}
          className={styles.testimonialsIntro}
        />
        <ul className={styles.testimonialsList}>
          {reviews.map((review) => {
            const name = t(`items.${review}.name`);
            return (
              <li key={review}>
                <figure className={styles.testimonialsCard}>
                  <svg
                    className={styles.testimonialsStars}
                    viewBox={`0 0 ${rating * 24} 24`}
                    role="img"
                    aria-label={t('rating', { rating })}
                    focusable="false"
                  >
                    {Array.from({ length: rating }, (_, index) => (
                      <path key={index} d={star} transform={`translate(${index * 24} 0)`} />
                    ))}
                  </svg>
                  <blockquote className={styles.testimonialsQuote}>
                    <p>{t(`items.${review}.quote`)}</p>
                  </blockquote>
                  <figcaption className={styles.testimonialsAuthor}>
                    {/* Fixed box: the placeholder alone would take the full width. */}
                    <span className={styles.testimonialsPortrait}>
                      <ImagePlaceholder
                        ratio="1:1"
                        label={t('portrait', { name })}
                        photo={reviewPhotos[review]}
                        sizes="48px"
                      />
                    </span>
                    <span className={styles.testimonialsWho}>
                      <span className={styles.testimonialsName}>{name}</span>
                      <span className={styles.testimonialsContext}>
                        {t(`items.${review}.context`)}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
