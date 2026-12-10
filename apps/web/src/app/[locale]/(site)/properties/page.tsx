import type { Metadata } from 'next';
import { listingCoverPhoto } from '@/config/photos';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ListingFilterForm } from '@/components/forms/ListingFilterForm';
import { ListingFilters } from '@/components/sections/ListingFilters';
import { ListingMap, type MapListing } from '@/components/sections/ListingMap';
import { ListingResults } from '@/components/sections/ListingResults';
import { ListingsHeader } from '@/components/sections/ListingsHeader';
import { ListingsToolbar } from '@/components/sections/ListingsToolbar';
import { getPathname } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import {
  countActiveFilters,
  emptyListingQuery,
  listingQueryHref,
  parseListingQuery,
  propertiesPath,
  type ListingQuery,
} from '@/lib/data/listingQuery';
import { listingHref, localize, searchListings } from '@/lib/data/listings';
import type { Listing } from '@/lib/data/schemas';
import { formatMoney, formatNumber, intlLocale } from '@/lib/format';
import { alternatesFor, localizedUrl } from '@/lib/seo/alternates';
import { serializeJsonLd } from '@/lib/seo/jsonLd';
import styles from './page.module.scss';

type SearchParams = Record<string, string | string[] | undefined>;
type PropertiesPageProps = {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<SearchParams>;
};

/** The filter form every input of the page belongs to (`form="listing-filters"`). */
const formId = 'listing-filters';

/** The title's place: the chosen city, or Morocco ("au Maroc" / "à Tanger" in French). */
async function titleValues(query: ListingQuery, locale: Locale) {
  const [t, tCities] = await Promise.all([
    getTranslations({ locale, namespace: 'properties' }),
    getTranslations({ locale, namespace: 'cities' }),
  ]);
  return query.city
    ? { place: tCities(query.city), scope: 'city' }
    : { place: t('morocco'), scope: 'country' };
}

/** Only the offer and the city make a page of its own; every other choice is a view of it. */
function isIndexable(query: ListingQuery): boolean {
  const kept = { ...emptyListingQuery, mode: query.mode, city: query.city };
  return listingQueryHref(query) === listingQueryHref(kept);
}

export async function generateMetadata({
  params,
  searchParams,
}: PropertiesPageProps): Promise<Metadata> {
  const { locale } = await params;
  const query = parseListingQuery(await searchParams);
  const t = await getTranslations({ locale, namespace: 'properties' });
  const title = t(`metaTitle.${query.mode ?? 'all'}`, await titleValues(query, locale));
  const canonicalHref = listingQueryHref({
    ...emptyListingQuery,
    mode: query.mode,
    city: query.city,
  });
  const alternates = alternatesFor(canonicalHref, locale);

  return {
    title,
    description: t('metaDescription'),
    alternates,
    robots: isIndexable(query) ? undefined : { index: false, follow: true },
    openGraph: {
      type: 'website',
      title,
      description: t('metaDescription'),
      url: alternates.canonical,
      locale,
    },
  };
}

/** "6.9M" on a sale pin, "16,000 / month" on a rental one. */
function shortPrice(
  listing: Listing,
  locale: Locale,
  perMonth: string,
  perNight: string,
  onRequest: string,
) {
  if (listing.price === null) return onRequest;
  if (listing.mode === 'buy') {
    return new Intl.NumberFormat(intlLocale(locale), {
      notation: 'compact',
      maximumSignificantDigits: 2,
    }).format(listing.price);
  }
  return `${formatNumber(listing.price, locale)} ${listing.mode === 'rent' ? perMonth : perNight}`;
}

/** Properties: every home for sale, to rent or for a short stay, filtered from the URL. */
export default async function PropertiesPage({ params, searchParams }: PropertiesPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const query = parseListingQuery(await searchParams);
  const [result, t, tPrice, tCard, tCities, tModes] = await Promise.all([
    searchListings(query),
    getTranslations({ locale, namespace: 'properties' }),
    getTranslations({ locale, namespace: 'price' }),
    getTranslations({ locale, namespace: 'properties.card' }),
    getTranslations({ locale, namespace: 'cities' }),
    getTranslations({ locale, namespace: 'listingModes' }),
  ]);

  const action = getPathname({ href: propertiesPath, locale });
  const clearHref = listingQueryHref({ ...emptyListingQuery, view: query.view });
  const isMap = query.view === 'map';

  const mapListings: MapListing[] = isMap
    ? result.matches.map((listing) => {
        const period =
          listing.mode === 'rent'
            ? tPrice('perMonth')
            : listing.mode === 'stay'
              ? tPrice('perNight')
              : '';
        const facts = [
          listing.bedrooms
            ? `${formatNumber(listing.bedrooms, locale)} ${tCard('units.beds', { count: listing.bedrooms })}`
            : null,
          listing.bathrooms
            ? `${formatNumber(listing.bathrooms, locale)} ${tCard('units.baths', { count: listing.bathrooms })}`
            : null,
          `${formatNumber(listing.area, locale)} ${tCard('units.area')}`,
        ].filter(Boolean);
        return {
          id: listing.id,
          href: listingHref(listing),
          title: localize(listing.title, locale),
          place: `${tCities(listing.city)} · ${tModes(listing.mode)}`,
          reference: listing.ref,
          price:
            listing.price === null
              ? tPrice('onRequest')
              : `${formatMoney(listing.price, locale)}${period ? ` ${period}` : ''}`,
          shortPrice: shortPrice(
            listing,
            locale,
            tPrice('perMonth'),
            tPrice('perNight'),
            tPrice('onRequest'),
          ),
          facts: facts.join(' · '),
          photoLabel: localize(listing.photo.alt, locale),
          photo: listingCoverPhoto(listing).src,
          photoCaption: localize(listing.photo.caption, locale),
          underOffer: listing.status === 'under-offer',
          lat: listing.location.lat,
          lng: listing.location.lng,
        };
      })
    : [];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: t('breadcrumbHome'),
        item: localizedUrl('/', locale),
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: t('breadcrumb'),
        item: localizedUrl(propertiesPath, locale),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <ListingFilterForm id={formId} action={action} />
      {isMap && <input type="hidden" name="view" value="map" form={formId} />}
      <ListingsHeader query={query} counts={result.counts} formId={formId} />
      <section className={styles.propertiesBody} aria-label={t('breadcrumb')}>
        <div className={styles.propertiesLayout}>
          <ListingFilters
            query={query}
            prices={result.prices}
            total={result.total}
            activeCount={countActiveFilters(query)}
            clearHref={clearHref}
            formId={formId}
          />
          <div className={styles.propertiesResults}>
            <ListingsToolbar query={query} total={result.total} formId={formId} />
            {isMap && result.total > 0 ? (
              <ListingMap
                listings={mapListings}
                labels={{
                  map: t('map.label'),
                  list: t('map.list', { count: mapListings.length }),
                  see: t('map.see'),
                  loading: t('map.loading'),
                }}
              />
            ) : (
              <ListingResults
                query={query}
                items={result.items}
                total={result.total}
                today={result.today}
                clearHref={clearHref}
              />
            )}
          </div>
        </div>
      </section>
    </>
  );
}
