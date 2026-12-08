import { useTranslations } from 'next-intl';
import { emphasis } from '@/components/ui/Heading';
import type { AboutContent } from '@/lib/data/schemas';
import { SectionIntro } from '../SectionIntro';
import styles from './AboutTimeline.module.scss';

type AboutTimelineProps = { events: AboutContent['timeline'] };

/** "A few dates": the agency's milestones, oldest first (a column on phones, a row from 1024px). */
export function AboutTimeline({ events }: AboutTimelineProps) {
  const t = useTranslations('aboutPage.timeline');
  const first = events[0];
  if (!first) return null;

  return (
    <section className={styles.aboutTimeline} aria-labelledby="about-timeline-title">
      <div className={styles.aboutTimelineInner}>
        <SectionIntro
          eyebrow={t('eyebrow', { year: String(first.year) })}
          title={t.rich('title', { em: emphasis })}
          titleId="about-timeline-title"
        />
        <ol className={styles.aboutTimelineList}>
          {events.map((event) => (
            <li key={event.key} className={styles.aboutTimelineItem}>
              <time dateTime={String(event.year)} className={styles.aboutTimelineYear}>
                {event.year}
              </time>
              <h3 className={styles.aboutTimelineTitle}>{t(`items.${event.key}.title`)}</h3>
              <p className={styles.aboutTimelineText}>{t(`items.${event.key}.text`)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
