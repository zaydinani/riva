import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { brand } from '@/brand.config';
import { CityAdvisors } from '@/components/sections/CityAdvisors';
import { CityGoodFor } from '@/components/sections/CityGoodFor';
import { CityHero } from '@/components/sections/CityHero';
import { CityHomes } from '@/components/sections/CityHomes';
import { CityNumbers } from '@/components/sections/CityNumbers';
import { CityTravel } from '@/components/sections/CityTravel';
import type { Locale } from '@/i18n/routing';
import { whatsappUrl } from '@/lib/contact/whatsapp';
import { getCityFacts, getCitySlugs, isCity } from '@/lib/data/cities';
import { getCityAdvisors, getCityListings } from '@/lib/data/listings';
import { alternatesFor } from '@/lib/seo/alternates';

type CityPageProps = { params: Promise<{ locale: Locale; slug: string }> };

/** One page per city, built ahead of time; any other slug is a 404. */
export async function generateStaticParams() {
  return (await getCitySlugs()).map((slug) => ({ slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: CityPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isCity(slug)) return {};
  const [t, tCities] = await Promise.all([
    getTranslations({ locale, namespace: 'cityPage.meta' }),
    getTranslations({ locale, namespace: 'cities' }),
  ]);
  const city = tCities(slug);
  const title = t('title', { city });
  const description = t('description', { city });
  const alternates = alternatesFor(`/cities/${slug}`, locale);
  return {
    title,
    description,
    alternates,
    openGraph: { type: 'website', title, description, url: alternates.canonical, locale },
  };
}

/**
 * A city page: "Living in <city>" with the numbers, what the city is good for (and one honest
 * note), three homes, getting around, and the advisors who work there.
 */
export default async function CityPage({ params }: CityPageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  if (!isCity(slug)) notFound();

  const [cities, facts, homes, advisors] = await Promise.all([
    getCitySlugs(),
    getCityFacts(slug),
    getCityListings(slug),
    getCityAdvisors(slug),
  ]);

  return (
    <>
      <CityHero city={slug} cities={cities}>
        <CityNumbers city={slug} numbers={facts.numbers} />
      </CityHero>
      <CityGoodFor city={slug} reasons={facts.goodFor} />
      <CityHomes city={slug} homes={homes.items} total={homes.total} />
      <CityTravel city={slug} travel={facts.travel} />
      <CityAdvisors
        city={slug}
        advisors={advisors}
        whatsappHref={(message) => whatsappUrl(brand.contact.whatsapp, message)}
      />
    </>
  );
}
