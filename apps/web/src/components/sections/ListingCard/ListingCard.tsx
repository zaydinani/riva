import clsx from 'clsx';
import { BadgeCheck, Camera, MapPin, Play } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { factIcons, featureIcons } from '@/config/listingIcons';
import { Icon } from '@/components/ui/Icon';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { Price } from '@/components/ui/Price';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { listingHref, listingTag, localize, photoTotal } from '@/lib/data/listingText';
import type { Listing } from '@/lib/data/schemas';
import { formatDate, formatMoney, formatNumber } from '@/lib/format';
import { listingCoverPhoto } from '@/config/photos';
import styles from './ListingCard.module.scss';

type ListingCardProps = {
  listing: Listing;
  /** `YYYY-MM-DD` in the shop's time zone, for the "New listing" tag. */
  today: string;
  headingLevel?: 'h2' | 'h3';
  className?: string;
};

const tagClass = {
  available: undefined,
  'under-offer': styles.listingCardTagOffer,
  new: styles.listingCardTagNew,
} as const;

/** Shown on a card at most (the home's page lists them all). */
const maxFeatures = 4;

/**
 * The large card of the Properties page: photo with its tag, photo and video counts; city, offer
 * and reference; title (one link stretched over the card); price with its note; key facts with
 * icons; up to four features; who visited it and when.
 */
export function ListingCard({
  listing,
  today,
  headingLevel: HeadingTag = 'h3',
  className,
}: ListingCardProps) {
  const t = useTranslations('properties.card');
  const tCities = useTranslations('cities');
  const tModes = useTranslations('listingModes');
  const tFeatures = useTranslations('features');
  const locale = useLocale() as Locale;

  const tag = listingTag(listing, today);
  const facts = [
    ...(listing.mode === 'stay' && listing.guests
      ? [{ key: 'guests', icon: factIcons.guests, value: listing.guests }]
      : []),
    ...(listing.bedrooms ? [{ key: 'beds', icon: factIcons.beds, value: listing.bedrooms }] : []),
    ...(listing.bathrooms
      ? [{ key: 'baths', icon: factIcons.baths, value: listing.bathrooms }]
      : []),
    { key: 'area', icon: factIcons.area, value: listing.area },
    ...(listing.plot ? [{ key: 'plot', icon: factIcons.plot, value: listing.plot }] : []),
  ].slice(0, 4) as {
    key: 'guests' | 'beds' | 'baths' | 'area' | 'plot';
    icon: typeof factIcons.area;
    value: number;
  }[];

  const note =
    listing.mode === 'rent'
      ? t('rentNote')
      : listing.mode === 'stay'
        ? t('stayNote')
        : listing.price !== null
          ? t('perM2', {
              price: formatMoney(Math.round(listing.price / listing.area / 10) * 10, locale),
            })
          : undefined;
  const period = listing.mode === 'stay' ? 'night' : listing.mode === 'rent' ? 'month' : undefined;

  return (
    <article className={clsx(styles.listingCard, className)}>
      <div className={styles.listingCardMedia}>
        <ImagePlaceholder
          ratio="3:2"
          label={localize(listing.photo.alt, locale)}
          photo={listingCoverPhoto(listing)}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          caption={localize(listing.photo.caption, locale)}
        />
        <span className={clsx(styles.listingCardTag, tagClass[tag])}>{t(`tag.${tag}`)}</span>
        <span className={styles.listingCardBadges}>
          <span className={styles.listingCardBadge}>
            <Icon icon={Camera} size="sm" />
            {t('photos', { count: photoTotal(listing) })}
          </span>
          {listing.hasVideo && (
            <span className={styles.listingCardBadge}>
              <Icon icon={Play} size="sm" />
              {t('video')}
            </span>
          )}
        </span>
      </div>

      <div className={styles.listingCardBody}>
        <p className={styles.listingCardMeta}>
          <span className={styles.listingCardPlace}>
            <Icon icon={MapPin} size="sm" />
            {tCities(listing.city)} · {tModes(listing.mode)}
          </span>
          <span className={styles.listingCardRef}>{listing.ref}</span>
        </p>
        <HeadingTag className={styles.listingCardTitle}>
          <Link href={listingHref(listing)} className={styles.listingCardLink}>
            {localize(listing.title, locale)}
          </Link>
        </HeadingTag>
        <p className={styles.listingCardPrice}>
          <Price amount={listing.price} period={period} size="lg" />
          {note && <span className={styles.listingCardNote}>{note}</span>}
        </p>
        <ul className={styles.listingCardFacts}>
          {facts.map((fact) => (
            <li key={fact.key} className={styles.listingCardFact}>
              <Icon icon={fact.icon} />
              <span>
                <b>{formatNumber(fact.value, locale)}</b>{' '}
                {t(`units.${fact.key}`, { count: fact.value })}
              </span>
            </li>
          ))}
        </ul>
        {listing.features.length > 0 && (
          <ul className={styles.listingCardFeatures} aria-label={t('features')}>
            {listing.features.slice(0, maxFeatures).map((feature) => (
              <li key={feature} className={styles.listingCardFeature}>
                <Icon icon={featureIcons[feature]} size="sm" />
                {tFeatures(feature)}
              </li>
            ))}
          </ul>
        )}
        <p className={styles.listingCardVisited}>
          <Icon icon={BadgeCheck} size="sm" />
          {t('visited', {
            advisor: listing.visit.advisor,
            date: formatDate(listing.visit.date, locale, 'medium'),
          })}
        </p>
      </div>
    </article>
  );
}
