import { Plane, TrainFront, Waves } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { emphasis } from '@/components/ui/Heading';
import { Icon } from '@/components/ui/Icon';
import type { Locale } from '@/i18n/routing';
import type { City, CityFacts } from '@/lib/data/schemas';
import { formatDuration } from '@/lib/format';
import { SectionIntro } from '../SectionIntro';
import styles from './CityTravel.module.scss';

const kinds = [
  { key: 'train', icon: TrainFront },
  { key: 'airport', icon: Plane },
  { key: 'coast', icon: Waves },
] as const;

type CityTravelProps = { city: City; travel: CityFacts['travel'] };

/** "Getting around": train, airport and the sea, each with where to and how long. */
export function CityTravel({ city, travel }: CityTravelProps) {
  const t = useTranslations('cityPage');
  const locale = useLocale() as Locale;

  return (
    <section className={styles.cityTravel} aria-labelledby="city-travel-title">
      <div className={styles.cityTravelInner}>
        <SectionIntro
          eyebrow={t('travel.eyebrow')}
          title={t.rich('travel.title', { em: emphasis })}
          titleId="city-travel-title"
          text={t('travel.text')}
        />
        <ul className={styles.cityTravelList}>
          {kinds.map(({ key, icon }) => (
            <li key={key} className={styles.cityTravelItem}>
              <Icon icon={icon} size="lg" className={styles.cityTravelIcon} />
              <h3 className={styles.cityTravelKind}>{t(`travel.kinds.${key}`)}</h3>
              <p className={styles.cityTravelPlace}>{t(`cities.${city}.travel.${key}`)}</p>
              <p className={styles.cityTravelTime}>{formatDuration(travel[key], locale)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
