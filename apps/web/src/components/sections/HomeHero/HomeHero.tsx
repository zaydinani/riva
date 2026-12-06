import { useLocale, useTranslations } from 'next-intl';
import { brand } from '@/brand.config';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading, emphasis } from '@/components/ui/Heading';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { Price } from '@/components/ui/Price';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { listingHref, localize } from '@/lib/data/listings';
import type { AgencyNumbers, Listing } from '@/lib/data/schemas';
import { formatNumber } from '@/lib/format';
import { HeroSearch } from '../HeroSearch';
import styles from './HomeHero.module.scss';

type HomeHeroProps = {
  numbers: AgencyNumbers;
  /** The home shown in the small card at the bottom of the hero. */
  featured?: Listing;
};

const cities = ['tangier', 'marrakech', 'casablanca'] as const;

/**
 * Home hero: dark coast photo (a video later) under the transparent header, the H1, three
 * numbers, a featured home, the search form, and the wide shoreline as its lower edge.
 */
export function HomeHero({ numbers, featured }: HomeHeroProps) {
  const t = useTranslations('home.hero');
  const tCities = useTranslations('cities');
  const locale = useLocale() as Locale;
  const { wide } = brand.identity.shoreline;

  const stats = [
    { key: 'homesListed', value: formatNumber(numbers.homesListed, locale) },
    { key: 'cities', value: formatNumber(numbers.cities, locale) },
    { key: 'stayConfirm', value: t('stats.hours', { count: numbers.stayConfirmHours }) },
  ] as const;

  return (
    <section className={styles.homeHero} aria-labelledby="home-hero-title">
      {/* The video goes here once the owner sends it; until then a dark placeholder. */}
      <div className={styles.homeHeroMedia} aria-hidden="true">
        <span className={styles.homeHeroMediaCaption}>{t('videoCaption')}</span>
      </div>

      <div className={styles.homeHeroInner}>
        <div className={styles.homeHeroCopy}>
          <Eyebrow tone="inverse">{cities.map((city) => tCities(city)).join(' · ')}</Eyebrow>
          <Heading as="h1" size="5xl" tone="inverse" id="home-hero-title">
            {t.rich('title', { em: emphasis })}
          </Heading>
          <p className={styles.homeHeroLead}>{t('lead')}</p>
        </div>

        <div className={styles.homeHeroBottom}>
          <dl className={styles.homeHeroStats}>
            {stats.map((stat) => (
              <div key={stat.key} className={styles.homeHeroStat}>
                <dt className={styles.homeHeroStatLabel}>{t(`stats.${stat.key}`)}</dt>
                <dd className={styles.homeHeroStatValue}>{stat.value}</dd>
              </div>
            ))}
          </dl>

          {featured && (
            <Link href={listingHref(featured)} className={styles.homeHeroFeatured}>
              <ImagePlaceholder
                ratio="4:3"
                label={localize(featured.photo.alt, locale)}
                tone="dark"
                className={styles.homeHeroFeaturedPhoto}
              />
              <span className={styles.homeHeroFeaturedBody}>
                <span className={styles.homeHeroFeaturedEyebrow}>
                  {t('featured', { city: tCities(featured.city) })}
                </span>
                <span className={styles.homeHeroFeaturedTitle}>
                  {localize(featured.title, locale)}
                </span>
                <Price
                  amount={featured.price}
                  period={featured.mode === 'rent' ? 'month' : undefined}
                  className={styles.homeHeroFeaturedPrice}
                />
                <span className={styles.homeHeroFeaturedCta}>
                  {t('seeHome')} <span aria-hidden="true">→</span>
                </span>
              </span>
            </Link>
          )}
        </div>

        <HeroSearch numbers={numbers} />
      </div>

      <svg
        className={styles.homeHeroEdge}
        viewBox={wide.viewBox}
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <path className={styles.homeHeroEdgeFill} d={`${wide.path} L1440 73 L0 73 Z`} />
        <path className={styles.homeHeroEdgeLine} d={wide.path} />
      </svg>
    </section>
  );
}
