import clsx from 'clsx';
import { useLocale, useTranslations } from 'next-intl';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { Price } from '@/components/ui/Price';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { listingHref, localize } from '@/lib/data/listingText';
import type { Listing } from '@/lib/data/schemas';
import { formatArea } from '@/lib/format';
import { listingCoverPhoto } from '@/config/photos';
import styles from './PropertyCard.module.scss';

type PropertyCardProps = {
  listing: Listing;
  /** Heading level inside the page's outline. */
  headingLevel?: 'h3' | 'h4';
  className?: string;
};

/**
 * A home in a grid: photo with its offer tag, city, title, price and key facts. One link
 * (the title) stretched over the whole card.
 */
export function PropertyCard({
  listing,
  headingLevel: HeadingTag = 'h3',
  className,
}: PropertyCardProps) {
  const tCities = useTranslations('cities');
  const tModes = useTranslations('listingModes');
  const tUnits = useTranslations('units');
  const locale = useLocale() as Locale;

  const facts =
    listing.mode === 'stay'
      ? [
          tUnits('guests', { count: listing.guests ?? 0 }),
          tUnits('bedrooms', { count: listing.bedrooms }),
          listing.highlight ? localize(listing.highlight, locale) : undefined,
        ]
      : [
          tUnits('bedrooms', { count: listing.bedrooms }),
          tUnits('bathrooms', { count: listing.bathrooms }),
          formatArea(listing.area, locale),
        ];
  const period = listing.mode === 'stay' ? 'night' : listing.mode === 'rent' ? 'month' : undefined;

  return (
    <article className={clsx(styles.propertyCard, className)}>
      <div className={styles.propertyCardMedia}>
        <ImagePlaceholder
          ratio="4:3"
          label={localize(listing.photo.alt, locale)}
          photo={listingCoverPhoto(listing)}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          caption={localize(listing.photo.caption, locale)}
        />
        <span className={styles.propertyCardTag}>{tModes(listing.mode)}</span>
      </div>
      <div className={styles.propertyCardBody}>
        <p className={styles.propertyCardCity}>{tCities(listing.city)}</p>
        <div className={styles.propertyCardRow}>
          <HeadingTag className={styles.propertyCardTitle}>
            <Link href={listingHref(listing)} className={styles.propertyCardLink}>
              {localize(listing.title, locale)}
            </Link>
          </HeadingTag>
          <Price amount={listing.price} period={period} className={styles.propertyCardPrice} />
        </div>
        <p className={styles.propertyCardFacts}>
          {facts.filter((fact) => fact !== undefined).join(' · ')}
        </p>
      </div>
    </article>
  );
}
