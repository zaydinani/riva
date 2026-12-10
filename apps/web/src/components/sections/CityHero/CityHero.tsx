import clsx from 'clsx';
import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading, emphasis } from '@/components/ui/Heading';
import { Icon } from '@/components/ui/Icon';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { Link } from '@/i18n/navigation';
import type { City } from '@/lib/data/schemas';
import { cityPhotos } from '@/config/photos';
import styles from './CityHero.module.scss';

type CityHeroProps = {
  city: City;
  /** Every city with a page, for the switch at the top. */
  cities: readonly City[];
  /** Numbers block shown under the intro. */
  children?: ReactNode;
};

/** "Living in Tangier": links to the other cities, the page's H1, the intro and a wide photo. */
export function CityHero({ city, cities, children }: CityHeroProps) {
  const t = useTranslations('cityPage');
  const tCities = useTranslations('cities');
  const name = tCities(city);

  return (
    <section className={styles.cityHero} aria-labelledby="city-title">
      <div className={styles.cityHeroInner}>
        <nav aria-label={t('switcher')}>
          <ul className={styles.cityHeroSwitch}>
            {cities.map((other) => (
              <li key={other}>
                <Link
                  href={`/cities/${other}`}
                  aria-current={other === city ? 'page' : undefined}
                  className={clsx(
                    styles.cityHeroSwitchLink,
                    other === city && styles.cityHeroSwitchLinkIsCurrent,
                  )}
                >
                  {tCities(other)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.cityHeroCopy}>
          <Eyebrow dash>{t('hero.eyebrow')}</Eyebrow>
          <Heading as="h1" size="5xl" id="city-title">
            {t.rich('hero.title', { city: name, em: emphasis })}
          </Heading>
          <p className={styles.cityHeroText}>{t(`cities.${city}.intro`)}</p>
          <Button
            href={`/properties?city=${city}`}
            variant="outline"
            iconEnd={<Icon icon={ArrowRight} mirrorInRtl />}
          >
            {t('hero.browse', { city: name })}
          </Button>
        </div>
        {children}
      </div>
      <ImagePlaceholder
        ratio="fill"
        label={t(`cities.${city}.photoLabel`)}
        photo={cityPhotos[city][0]}
        sizes="100vw"
        priority
        caption={t('hero.photoCaption')}
        className={styles.cityHeroPhoto}
      />
    </section>
  );
}
