import { ArrowRight } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { emphasis } from '@/components/ui/Heading';
import { Icon } from '@/components/ui/Icon';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { Price } from '@/components/ui/Price';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { listingHref, localize } from '@/lib/data/listingText';
import type { Listing } from '@/lib/data/schemas';
import { formatArea } from '@/lib/format';
import { SectionIntro } from '../SectionIntro';
import { listingCoverPhoto } from '@/config/photos';
import styles from './JustListed.module.scss';

type JustListedProps = { listing?: Listing };

/** "Just listed": the newest home as one wide banner link with the "New listing" tag. */
export function JustListed({ listing }: JustListedProps) {
  const t = useTranslations('home.justListed');
  const tCities = useTranslations('cities');
  const tModes = useTranslations('listingModes');
  const tUnits = useTranslations('units');
  const locale = useLocale() as Locale;
  if (!listing) return null;

  return (
    <section className={styles.justListed} aria-labelledby="just-listed-title">
      <div className={styles.justListedInner}>
        <div className={styles.justListedHead}>
          <SectionIntro
            eyebrow={t('eyebrow')}
            title={t.rich('title', { em: emphasis })}
            titleId="just-listed-title"
          />
          <Link
            href={{ pathname: '/properties', query: { sort: 'newest' } }}
            className={styles.justListedMore}
          >
            {t('newest')}
            <Icon icon={ArrowRight} size="sm" mirrorInRtl />
          </Link>
        </div>

        <Link href={listingHref(listing)} className={styles.justListedBanner}>
          <ImagePlaceholder
            ratio="fill"
            tone="dark"
            label={localize(listing.photo.alt, locale)}
            photo={listingCoverPhoto(listing)}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            caption={localize(listing.photo.caption, locale)}
            className={styles.justListedPhoto}
          />
          <span className={styles.justListedShade} aria-hidden="true" />
          <span className={styles.justListedTag}>{t('tag')}</span>
          <span className={styles.justListedContent}>
            <span className={styles.justListedText}>
              <span className={styles.justListedWhere}>
                {tCities(listing.city)} · {tModes(listing.mode)}
              </span>
              <span className={styles.justListedTitle}>{localize(listing.title, locale)}</span>
              <span className={styles.justListedFacts}>
                <Price
                  amount={listing.price}
                  period={listing.mode === 'rent' ? 'month' : undefined}
                  className={styles.justListedPrice}
                />
                <span>{tUnits('bedrooms', { count: listing.bedrooms })}</span>
                <span>{tUnits('bathrooms', { count: listing.bathrooms })}</span>
                <span>{formatArea(listing.area, locale)}</span>
              </span>
            </span>
            <span className={styles.justListedCta}>{t('bookViewing')}</span>
          </span>
        </Link>
      </div>
    </section>
  );
}
