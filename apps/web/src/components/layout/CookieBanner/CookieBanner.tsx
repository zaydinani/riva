'use client';

import { useTranslations } from 'next-intl';
import { useId, useSyncExternalStore } from 'react';
import { Button } from '@/components/ui/Button';
import { Link } from '@/i18n/navigation';
import {
  readConsent,
  saveConsent,
  subscribeToConsent,
  type ConsentChoice,
} from '@/lib/consent/consent';
import styles from './CookieBanner.module.scss';

/** On the server the choice is unknown: render nothing, so returning visitors never see a flash. */
const unknownOnServer = (): ConsentChoice | 'unknown' => 'unknown';
const savedChoice = (): ConsentChoice | 'unknown' | null => readConsent();

/**
 * Cookie notice, shown until the visitor answers. The site only uses the cookies it needs to
 * work (the chosen language), so nothing changes today; the answer is kept for when measurement
 * is added (see lib/consent). Not a modal: the page stays usable and focus is never moved.
 */
export function CookieBanner() {
  const t = useTranslations('layout.cookies');
  const titleId = useId();
  const choice = useSyncExternalStore(subscribeToConsent, savedChoice, unknownOnServer);

  if (choice !== null) return null;

  return (
    <section className={styles.cookieBanner} aria-labelledby={titleId} data-cookie-banner="">
      <h2 id={titleId} className={styles.cookieBannerTitle}>
        {t('title')}
      </h2>
      <p className={styles.cookieBannerText}>
        {t('text')}{' '}
        <Link href="/legal/cookies" className={styles.cookieBannerLink}>
          {t('policy')}
        </Link>
      </p>
      <div className={styles.cookieBannerActions}>
        <Button size="md" onClick={() => saveConsent('accepted')}>
          {t('accept')}
        </Button>
        <Button size="md" variant="outline" onClick={() => saveConsent('refused')}>
          {t('refuse')}
        </Button>
      </div>
    </section>
  );
}
