import { ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { emphasis } from '@/components/ui/Heading';
import { Icon } from '@/components/ui/Icon';
import { Link } from '@/i18n/navigation';
import { emptyListingQuery, listingQueryHref } from '@/lib/data/listingQuery';
import type { Listing, Mode } from '@/lib/data/schemas';
import { PropertyCard } from '../PropertyCard';
import { SectionIntro } from '../SectionIntro';
import styles from './SimilarHomes.module.scss';

type SimilarHomesProps = {
  mode: Mode;
  listings: Listing[];
};

/** Other homes with the same offer, at the end of a home's page. Nothing when there are none. */
export function SimilarHomes({ mode, listings }: SimilarHomesProps) {
  const t = useTranslations('property.similar');
  if (listings.length === 0) return null;

  return (
    <section className={styles.similarHomes} aria-labelledby="similar-title">
      <div className={styles.similarHomesInner}>
        <div className={styles.similarHomesHead}>
          <SectionIntro
            eyebrow={t(`eyebrow.${mode}`)}
            title={t.rich(`title.${mode}`, { em: emphasis })}
            titleId="similar-title"
          />
          <Link
            href={listingQueryHref({ ...emptyListingQuery, mode })}
            className={styles.similarHomesAll}
          >
            {t(`all.${mode}`)}
            <Icon icon={ArrowRight} size="sm" mirrorInRtl />
          </Link>
        </div>
        <ul className={styles.similarHomesGrid}>
          {listings.map((listing) => (
            <li key={listing.id}>
              <PropertyCard listing={listing} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
