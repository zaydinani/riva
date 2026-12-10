import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { brand } from '@/brand.config';
import { AdvisorCard } from '@/components/sections/AdvisorCard';
import { BookingCard } from '@/components/sections/BookingCard';
import { BrochureRequest } from '@/components/sections/BrochureRequest';
import { CancellationPolicy } from '@/components/sections/CancellationPolicy';
import { HouseRules } from '@/components/sections/HouseRules';
import { ListingAbout } from '@/components/sections/ListingAbout';
import { ListingAmenities } from '@/components/sections/ListingAmenities';
import { ListingFloorPlans } from '@/components/sections/ListingFloorPlans';
import { listingCoverPhoto, listingRoomPhoto } from '@/config/photos';
import { ListingGallery, type GalleryPhoto } from '@/components/sections/ListingGallery';
import { ListingLocation } from '@/components/sections/ListingLocation';
import { ListingSummary } from '@/components/sections/ListingSummary';
import { SimilarHomes } from '@/components/sections/SimilarHomes';
import { StayBookingProvider } from '@/components/sections/StayBooking';
import { StayCalendar } from '@/components/sections/StayCalendar';
import { ViewingRequest } from '@/components/sections/ViewingRequest';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { ShareButton } from '@/components/ui/ShareButton';
import type { Locale } from '@/i18n/routing';
import { whatsappUrl } from '@/lib/contact/whatsapp';
import { emptyListingQuery, listingQueryHref } from '@/lib/data/listingQuery';
import {
  getListingPage,
  getListingSlugs,
  getSimilarListings,
  listingHref,
  localize,
} from '@/lib/data/listings';
import type { Listing } from '@/lib/data/schemas';
import { todayInShop } from '@/lib/format';
import { alternatesFor, localizedUrl } from '@/lib/seo/alternates';
import { serializeJsonLd } from '@/lib/seo/jsonLd';
import styles from './page.module.scss';

type PropertyPageProps = { params: Promise<{ locale: Locale; slug: string }> };

/** One page per home, built ahead of time; an unknown slug is a 404. */
export async function generateStaticParams() {
  return (await getListingSlugs()).map((slug) => ({ slug }));
}
export const dynamicParams = false;

/** The first paragraph, cut on a word to fit a meta description. */
function summary(text: string, max = 158): string {
  if (text.length <= max) return text;
  return `${text.slice(0, text.lastIndexOf(' ', max - 1))}…`;
}

export async function generateMetadata({ params }: PropertyPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const page = await getListingPage(slug);
  if (!page) return {};
  const { listing, details } = page;
  const [t, tCities, tModes] = await Promise.all([
    getTranslations({ locale, namespace: 'property.meta' }),
    getTranslations({ locale, namespace: 'cities' }),
    getTranslations({ locale, namespace: 'listingModes' }),
  ]);
  const title = t('title', {
    title: localize(listing.title, locale),
    city: tCities(listing.city),
    mode: tModes(listing.mode),
  });
  const description = summary(localize(details.description[0]!, locale));
  const alternates = alternatesFor(listingHref(listing), locale);
  // Sold and rented homes keep their page for links already shared, out of search results.
  const closed = listing.status === 'sold' || listing.status === 'rented';

  return {
    title,
    description,
    alternates,
    robots: closed ? { index: false, follow: true } : undefined,
    openGraph: { type: 'website', title, description, url: alternates.canonical, locale },
  };
}

const availability: Record<Listing['status'], string> = {
  available: 'https://schema.org/InStock',
  'under-offer': 'https://schema.org/LimitedAvailability',
  booked: 'https://schema.org/LimitedAvailability',
  sold: 'https://schema.org/SoldOut',
  rented: 'https://schema.org/SoldOut',
};

/** A home's own page: photos, facts, details, and the way to see it (viewing) or book it (stay). */
export default async function PropertyPage({ params }: PropertyPageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const page = await getListingPage(slug);
  if (!page) notFound();
  const { listing, details, advisor } = page;

  const [similar, t, tCommon, tProperties, tCities, tRooms] = await Promise.all([
    getSimilarListings(listing),
    getTranslations({ locale, namespace: 'property' }),
    getTranslations({ locale, namespace: 'common' }),
    getTranslations({ locale, namespace: 'properties' }),
    getTranslations({ locale, namespace: 'cities' }),
    getTranslations({ locale, namespace: 'rooms' }),
  ]);

  const title = localize(listing.title, locale);
  const builtOn = todayInShop();
  const modeHref = listingQueryHref({ ...emptyListingQuery, mode: listing.mode });
  const cityHref = listingQueryHref({
    ...emptyListingQuery,
    mode: listing.mode,
    city: listing.city,
  });
  const crumbs = [
    { label: tProperties('breadcrumbHome'), href: '/' },
    { label: t(`crumb.${listing.mode}`), href: modeHref },
    { label: tCities(listing.city), href: cityHref },
    { label: title },
  ];
  const photos: GalleryPhoto[] = [
    {
      label: localize(listing.photo.alt, locale),
      caption: localize(listing.photo.caption, locale),
      photo: listingCoverPhoto(listing),
    },
    ...listing.gallery.map((room) => ({
      label: t('gallery.alt', { room: tRooms(room), title }),
      caption: t('gallery.caption', { room: tRooms(room) }),
      photo: listingRoomPhoto(listing, room),
    })),
  ];

  const url = localizedUrl(listingHref(listing), locale);
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.label,
        item: localizedUrl(crumb.href ?? listingHref(listing), locale),
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'RealEstateListing',
      name: title,
      description: localize(details.description[0]!, locale),
      url,
      datePosted: listing.listedAt,
      identifier: listing.ref,
      ...(listing.price !== null && {
        offers: {
          '@type': 'Offer',
          price: listing.price,
          priceCurrency: brand.currency,
          availability: availability[listing.status],
          ...(listing.mode !== 'buy' && {
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              price: listing.price,
              priceCurrency: brand.currency,
              unitCode: listing.mode === 'rent' ? 'MON' : 'DAY',
            },
          }),
        },
      }),
    },
  ];

  const isStay = listing.mode === 'stay' && details.stay;
  const main = (
    <div className={styles.propertyMain}>
      <ListingAbout mode={listing.mode} description={details.description} />
      <ListingAmenities amenities={details.amenities} layout={isStay ? 'flat' : 'grouped'} />
      {details.stay && <StayCalendar />}
      {details.stay && (
        <HouseRules stay={details.stay} guests={listing.guests ?? 1} advisor={advisor.name} />
      )}
      <ListingFloorPlans plans={listing.floorPlans} />
      <ListingLocation mode={listing.mode} location={listing.location} nearby={details.nearby} />
      {details.stay && <CancellationPolicy deposit={details.stay.deposit} />}
    </div>
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <div className={styles.propertyTop}>
        <Breadcrumbs label={tCommon('breadcrumbs')} items={crumbs} />
        <ShareButton
          label={t('share.label')}
          ariaLabel={t('share.aria')}
          title={title}
          copiedLabel={t('share.copied')}
          failedLabel={t('share.failed')}
        />
      </div>
      <ListingGallery photos={photos} title={title} hasPlans={listing.floorPlans.length > 0} />
      <ListingSummary listing={listing} details={details} advisor={advisor} />

      {details.stay && listing.price !== null ? (
        <StayBookingProvider
          minNights={details.stay.minNights}
          bookedNights={details.stay.bookedNights}
          maxGuests={listing.guests ?? 1}
          builtOn={builtOn}
        >
          <div className={styles.propertyBody}>
            {main}
            <aside className={styles.propertyAside} aria-label={t('booking.label')}>
              <BookingCard
                listingId={listing.id}
                title={title}
                reference={listing.ref}
                nightly={listing.price}
                cleaningFee={details.stay.cleaningFee}
                advisorName={advisor.name}
                advisorCard={<AdvisorCard advisor={advisor} variant="compact" />}
              />
            </aside>
          </div>
        </StayBookingProvider>
      ) : (
        <div className={styles.propertyBody}>
          {main}
          <aside className={styles.propertyAside} aria-label={t('viewing.title')}>
            <ViewingRequest
              listingId={listing.id}
              advisorName={advisor.name}
              advisorCard={<AdvisorCard advisor={advisor} />}
              whatsappHref={whatsappUrl(
                brand.contact.whatsapp,
                t('viewing.whatsappMessage', { title, ref: listing.ref }),
              )}
              builtOn={builtOn}
            />
            <BrochureRequest listingId={listing.id} />
          </aside>
        </div>
      )}

      <SimilarHomes mode={listing.mode} listings={similar} />
    </>
  );
}
