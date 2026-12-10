import { MessageCircle } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading, emphasis } from '@/components/ui/Heading';
import { Icon } from '@/components/ui/Icon';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import type { Locale } from '@/i18n/routing';
import type { OwnerTerms } from '@/lib/data/schemas';
import { formatNumber, formatPercent } from '@/lib/format';
import { pagePhotos } from '@/config/photos';
import { CountUp } from '@/components/ui/CountUp';
import styles from './OwnerHero.module.scss';

type OwnerHeroProps = {
  numbers: OwnerTerms['numbers'];
  whatsappHref: string;
  /** `id` of the valuation section the main button scrolls to. */
  valuationId: string;
};

/** "Sell or rent out your home": the page's H1, the valuation button, four numbers, a photo. */
export function OwnerHero({ numbers, whatsappHref, valuationId }: OwnerHeroProps) {
  const t = useTranslations('listProperty.hero');
  const locale = useLocale() as Locale;

  const stats = [
    { key: 'homesSoldOrLet', value: formatNumber(numbers.homesSoldOrLet, locale) },
    { key: 'daysToSell', value: formatNumber(numbers.daysToSell, locale) },
    { key: 'ownersWhoReturn', value: formatPercent(numbers.ownersWhoReturn, locale) },
    { key: 'valuationHours', value: formatNumber(numbers.valuationHours, locale) },
  ] as const;

  return (
    <section className={styles.ownerHero} aria-labelledby="owner-title">
      <div className={styles.ownerHeroInner}>
        <div className={styles.ownerHeroCopy}>
          <Eyebrow dash>{t('eyebrow')}</Eyebrow>
          <Heading as="h1" size="5xl" id="owner-title">
            {t.rich('title', { em: emphasis })}
          </Heading>
          <p className={styles.ownerHeroText}>{t('text')}</p>
          <div className={styles.ownerHeroActions}>
            <Button href={`#${valuationId}`} size="lg">
              {t('cta')}
            </Button>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ownerHeroWhatsapp}
            >
              <Icon icon={MessageCircle} size="sm" />
              {t('whatsapp')}
            </a>
          </div>
          <dl className={styles.ownerHeroStats} aria-label={t('numbersLabel')}>
            {stats.map((stat) => (
              <div key={stat.key} className={styles.ownerHeroStat}>
                <dt className={styles.ownerHeroStatLabel}>{t(`numbers.${stat.key}`)}</dt>
                <dd className={styles.ownerHeroStatValue}>
                  <CountUp>{stat.value}</CountUp>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <ImagePlaceholder
          ratio="fill"
          label={t('photoLabel')}
          photo={pagePhotos.ownerHero}
          priority
          caption={t('photoCaption')}
          className={styles.ownerHeroPhoto}
        />
      </div>
    </section>
  );
}
