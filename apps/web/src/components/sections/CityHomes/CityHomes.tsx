import { ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { emphasis } from '@/components/ui/Heading';
import { Icon } from '@/components/ui/Icon';
import { Link } from '@/i18n/navigation';
import type { City, Listing } from '@/lib/data/schemas';
import { PropertyCard } from '../PropertyCard';
import { SectionIntro } from '../SectionIntro';
import styles from './CityHomes.module.scss';

type CityHomesProps = {
  city: City;
  /** Up to three homes. */
  homes: Listing[];
  /** Every home on offer in the city, for the link to the Properties page. */
  total: number;
};

/** "Homes in Tangier": three cards and the link to every home in the city. */
export function CityHomes({ city, homes, total }: CityHomesProps) {
  const t = useTranslations('cityPage.homes');
  const tCities = useTranslations('cities');
  if (homes.length === 0) return null;
  const name = tCities(city);

  return (
    <section className={styles.cityHomes} aria-labelledby="city-homes-title">
      <div className={styles.cityHomesInner}>
        <div className={styles.cityHomesHead}>
          <SectionIntro
            eyebrow={t('eyebrow')}
            title={t.rich('title', { city: name, em: emphasis })}
            titleId="city-homes-title"
          />
          <Link
            href={{ pathname: '/properties', query: { city } }}
            className={styles.cityHomesMore}
          >
            {t('all', { count: total, city: name })}
            <Icon icon={ArrowRight} size="sm" mirrorInRtl />
          </Link>
        </div>
        <ul className={styles.cityHomesGrid}>
          {homes.map((home) => (
            <li key={home.id}>
              <PropertyCard listing={home} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
