import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { brand } from '@/brand.config';
import { ChosenThisMonth } from '@/components/sections/ChosenThisMonth';
import { HomeFaq } from '@/components/sections/HomeFaq';
import { HomeHero } from '@/components/sections/HomeHero';
import { JustListed } from '@/components/sections/JustListed';
import { Newsletter } from '@/components/sections/Newsletter';
import { SunsetCta } from '@/components/sections/SunsetCta';
import { OfferShowcase } from '@/components/sections/OfferShowcase';
import { StaysByCity } from '@/components/sections/StaysByCity';
import { Testimonials } from '@/components/sections/Testimonials';
import { TwoDoors } from '@/components/sections/TwoDoors';
import { WhoWeAre } from '@/components/sections/WhoWeAre';
import { WhyRiva } from '@/components/sections/WhyRiva';
import type { Locale } from '@/i18n/routing';
import {
  getAgencyNumbers,
  getFeaturedListings,
  getNewestListing,
  getStaysByCity,
} from '@/lib/data/listings';
import { alternatesFor, localizedUrl } from '@/lib/seo/alternates';
import { homeJsonLd, serializeJsonLd } from '@/lib/seo/jsonLd';

type HomePageProps = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: HomePageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'metadata' });
  return {
    // The full title, without the "— Riva" template of inner pages.
    title: { absolute: t('title') },
    description: t('description'),
    alternates: alternatesFor('/', locale),
    openGraph: {
      type: 'website',
      siteName: t('siteName'),
      title: t('title'),
      description: t('description'),
      url: localizedUrl('/', locale),
      locale,
    },
  };
}

/** Home: the twelve sections of the approved design (the footer comes from the layout). */
export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [numbers, featured, newest, stays, t, tCities] = await Promise.all([
    getAgencyNumbers(),
    getFeaturedListings(3),
    getNewestListing(),
    getStaysByCity(),
    getTranslations({ locale, namespace: 'metadata' }),
    getTranslations({ locale, namespace: 'cities' }),
  ]);

  const jsonLd = homeJsonLd({
    url: localizedUrl('/', locale),
    description: t('description'),
    cityNames: brand.contact.offices.map((office) => tCities(office.city)),
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <HomeHero numbers={numbers} featured={featured[0]} />
      <WhoWeAre numbers={numbers} />
      <WhyRiva />
      <OfferShowcase counts={numbers.offers} />
      <ChosenThisMonth listings={featured} />
      <JustListed listing={newest} />
      <StaysByCity stays={stays} />
      <Testimonials />
      <HomeFaq />
      <TwoDoors />
      <Newsletter />
      <SunsetCta />
    </>
  );
}
