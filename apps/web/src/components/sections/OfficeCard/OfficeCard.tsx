import { ArrowUpRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { brand } from '@/brand.config';
import { Icon } from '@/components/ui/Icon';
import type { City } from '@/lib/data/schemas';
import styles from './OfficeCard.module.scss';

type Office = { city: City; street: string; postalCode: string };

type OfficeCardProps = { office: Office };

/** brand.config day ranges → message keys (shared with the footer). */
const dayKeys = { 'mon-fri': 'monFri', sat: 'sat' } as const;

/** Google Maps search for an address (no API key, opens the app on phones). */
export function directionsUrl(address: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

/**
 * One office: city, address, opening hours and a directions link. Short version for About;
 * the Contact page adds the photo, phone and advisor.
 */
export function OfficeCard({ office }: OfficeCardProps) {
  const t = useTranslations('aboutPage.offices');
  const tDays = useTranslations('layout.footer.days');
  const tCities = useTranslations('cities');
  const city = tCities(office.city);
  const address = t('address', { street: office.street, postalCode: office.postalCode, city });

  return (
    <article className={styles.officeCard}>
      <h3 className={styles.officeCardCity}>{city}</h3>
      <address className={styles.officeCardAddress}>{address}</address>
      <div>
        <h4 className={styles.officeCardLabel}>{t('hours')}</h4>
        <ul className={styles.officeCardHours}>
          {brand.contact.hours.map((slot) => (
            <li key={slot.days}>
              {tDays(dayKeys[slot.days])}{' '}
              <span dir="ltr">
                {slot.opens}–{slot.closes}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <a
        href={directionsUrl(
          `${office.street}, ${office.postalCode} ${tCities(office.city)}, Morocco`,
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('directionsLabel', { city })}
        className={styles.officeCardLink}
      >
        {t('directions')}
        <Icon icon={ArrowUpRight} size="sm" mirrorInRtl />
      </a>
    </article>
  );
}
