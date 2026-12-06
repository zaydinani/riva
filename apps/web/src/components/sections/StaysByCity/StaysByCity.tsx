import { ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { emphasis } from '@/components/ui/Heading';
import { Icon } from '@/components/ui/Icon';
import { Link } from '@/i18n/navigation';
import type { Listing } from '@/lib/data/schemas';
import { PropertyCard } from '../PropertyCard';
import { SectionIntro } from '../SectionIntro';
import styles from './StaysByCity.module.scss';

type StaysByCityProps = { stays: Listing[] };

/** "Stay in three cities": one short stay per city with its nightly price. */
export function StaysByCity({ stays }: StaysByCityProps) {
  const t = useTranslations('home.stays');
  if (stays.length === 0) return null;

  return (
    <section className={styles.staysByCity} aria-labelledby="stays-title">
      <div className={styles.staysByCityInner}>
        <div className={styles.staysByCityHead}>
          <SectionIntro
            eyebrow={t('eyebrow')}
            title={t.rich('title', { em: emphasis })}
            titleId="stays-title"
          />
          <Link
            href={{ pathname: '/properties', query: { mode: 'stay' } }}
            className={styles.staysByCityMore}
          >
            {t('all')}
            <Icon icon={ArrowRight} size="sm" mirrorInRtl />
          </Link>
        </div>
        <ul className={styles.staysByCityGrid}>
          {stays.map((stay) => (
            <li key={stay.id}>
              <PropertyCard listing={stay} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
