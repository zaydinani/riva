import { ArrowUpRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { brand } from '@/brand.config';
import { Icon } from '@/components/ui/Icon';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import type { City } from '@/lib/data/schemas';
import { pagePhotos } from '@/config/photos';
import styles from './OfficeCard.module.scss';

type Office = { city: City; street: string; postalCode: string };

type OfficeCardProps = {
  office: Office;
  /** Long version (Contact): a photo of the office on top. */
  photo?: { label: string; caption?: string };
  /** Long version: more details after the hours (phone, advisor). */
  children?: ReactNode;
  /** Long version: buttons at the bottom, after the directions link (WhatsApp). */
  actions?: ReactNode;
};

/** brand.config day ranges → message keys (shared with the footer). */
const dayKeys = { 'mon-fri': 'monFri', sat: 'sat' } as const;

/** Google Maps search for an address (no API key, opens the app on phones). */
export function directionsUrl(address: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

/**
 * One office: city, address, opening hours and a directions link. Short version for About;
 * the Contact page passes a photo, more details (phone, advisor) and actions (WhatsApp).
 */
export function OfficeCard({ office, photo, children, actions }: OfficeCardProps) {
  const t = useTranslations('aboutPage.offices');
  const tDays = useTranslations('layout.footer.days');
  const tCities = useTranslations('cities');
  const city = tCities(office.city);
  const address = t('address', { street: office.street, postalCode: office.postalCode, city });

  return (
    <article className={styles.officeCard}>
      {photo && (
        <div className={styles.officeCardPhoto}>
          <ImagePlaceholder
            ratio="3:2"
            label={photo.label}
            caption={photo.caption}
            photo={pagePhotos.office(office.city)}
            sizes="(min-width: 1024px) 33vw, 100vw"
          />
        </div>
      )}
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
      {children}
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
      {actions && <div className={styles.officeCardActions}>{actions}</div>}
    </article>
  );
}
