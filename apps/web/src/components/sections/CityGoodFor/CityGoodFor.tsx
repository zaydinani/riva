import {
  Briefcase,
  CalendarCheck,
  Expand,
  GraduationCap,
  Info,
  Landmark,
  Sun,
  TrainFront,
  Waves,
  type LucideIcon,
} from 'lucide-react';
import { useTranslations } from 'next-intl';
import { emphasis } from '@/components/ui/Heading';
import { Icon } from '@/components/ui/Icon';
import type { City, CityReason } from '@/lib/data/schemas';
import { SectionIntro } from '../SectionIntro';
import styles from './CityGoodFor.module.scss';

const icons: Record<CityReason, LucideIcon> = {
  sea: Waves,
  commute: TrainFront,
  value: Expand,
  sun: Sun,
  history: Landmark,
  stays: CalendarCheck,
  work: Briefcase,
  schools: GraduationCap,
};

type CityGoodForProps = { city: City; reasons: readonly CityReason[] };

/** "What Tangier is good for": three cards, then one honest note about the city. */
export function CityGoodFor({ city, reasons }: CityGoodForProps) {
  const t = useTranslations('cityPage');
  const tCities = useTranslations('cities');

  return (
    <section className={styles.cityGoodFor} aria-labelledby="city-good-for-title">
      <div className={styles.cityGoodForInner}>
        <SectionIntro
          eyebrow={t('goodFor.eyebrow')}
          title={t.rich('goodFor.title', { city: tCities(city), em: emphasis })}
          titleId="city-good-for-title"
        />
        {/* Each city has texts only for its own reasons, so these keys are checked by the
            content tests rather than by the message types. */}
        <ul className={styles.cityGoodForList}>
          {reasons.map((reason) => (
            <li key={reason} className={styles.cityGoodForCard}>
              <span className={styles.cityGoodForIcon}>
                <Icon icon={icons[reason]} size="lg" />
              </span>
              <h3 className={styles.cityGoodForTitle}>
                {t(`cities.${city}.goodFor.${reason}.title` as never)}
              </h3>
              <p className={styles.cityGoodForText}>
                {t(`cities.${city}.goodFor.${reason}.text` as never)}
              </p>
            </li>
          ))}
        </ul>
        <p className={styles.cityGoodForNote}>
          <Icon icon={Info} size="sm" className={styles.cityGoodForNoteIcon} />
          <span>
            <strong>{t('goodFor.noteTitle')}</strong> {t(`cities.${city}.note`)}
          </span>
        </p>
      </div>
    </section>
  );
}
