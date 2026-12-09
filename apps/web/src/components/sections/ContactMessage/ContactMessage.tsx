import { TrainFront } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { emphasis } from '@/components/ui/Heading';
import { Icon } from '@/components/ui/Icon';
import type { Locale } from '@/i18n/routing';
import type { ContactContent } from '@/lib/data/schemas';
import { formatDuration } from '@/lib/format';
import { SectionIntro } from '../SectionIntro';
import styles from './ContactMessage.module.scss';

type ContactMessageProps = {
  trains: ContactContent['trains'];
  /** The message form. */
  children: ReactNode;
};

/** "Send a message": the intro and the train times between our cities, the form beside them. */
export function ContactMessage({ trains, children }: ContactMessageProps) {
  const t = useTranslations('contactPage.message');
  const tCities = useTranslations('cities');
  const locale = useLocale() as Locale;

  return (
    <section className={styles.contactMessage} aria-labelledby="contact-message-title">
      <div className={styles.contactMessageInner}>
        <div className={styles.contactMessageAside}>
          <SectionIntro
            eyebrow={t('eyebrow')}
            title={t.rich('title', { em: emphasis })}
            titleId="contact-message-title"
            text={t('text')}
          />
          <div className={styles.contactMessageTrains}>
            <h3 className={styles.contactMessageTrainsTitle} id="contact-trains-title">
              {t('trains.title')}
            </h3>
            <ul aria-labelledby="contact-trains-title" className={styles.contactMessageRoutes}>
              {trains.map((route) => (
                <li key={`${route.from}-${route.to}`} className={styles.contactMessageRoute}>
                  <Icon icon={TrainFront} size="sm" />
                  <span>
                    {t('trains.route', { from: tCities(route.from), to: tCities(route.to) })}
                  </span>
                  <span className={styles.contactMessageTime}>
                    {formatDuration(route.minutes, locale)}
                  </span>
                </li>
              ))}
            </ul>
            <p className={styles.contactMessageNote}>{t('trains.note')}</p>
          </div>
        </div>
        <div className={styles.contactMessageForm}>{children}</div>
      </div>
    </section>
  );
}
