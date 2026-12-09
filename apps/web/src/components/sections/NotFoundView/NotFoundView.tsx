import { ArrowRight, MessageCircle } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { brand } from '@/brand.config';
import { SelectField } from '@/components/forms/SelectField';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading, emphasis } from '@/components/ui/Heading';
import { Icon } from '@/components/ui/Icon';
import { Shoreline } from '@/components/ui/Shoreline';
import { Link, getPathname } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { whatsappUrl } from '@/lib/contact/whatsapp';
import { cityValues } from '@/lib/data/vocabulary';
import styles from './NotFoundView.module.scss';

const modes = ['buy', 'rent', 'stay'] as const;

const links = [
  { key: 'buy', href: '/properties?mode=buy' },
  { key: 'rent', href: '/properties?mode=rent' },
  { key: 'stay', href: '/properties?mode=stay' },
  { key: 'findHome', href: '/find-a-home' },
] as const;

/**
 * "This page has moved": a big 404 over the broken shoreline, a small search (plain GET form to
 * the listings), the way home, an advisor on WhatsApp and four popular pages.
 */
export function NotFoundView() {
  const t = useTranslations('notFound');
  const tModes = useTranslations('modes');
  const tCities = useTranslations('cities');
  const locale = useLocale() as Locale;

  return (
    <section className={styles.notFound} aria-labelledby="not-found-title">
      <div className={styles.notFoundInner}>
        <div className={styles.notFoundMark} aria-hidden="true">
          <span className={styles.notFoundCode}>404</span>
          <Shoreline variant="broken" animate className={styles.notFoundLine} />
        </div>
        <div className={styles.notFoundCopy}>
          <Eyebrow dash>{t('eyebrow')}</Eyebrow>
          <Heading as="h1" size="4xl" id="not-found-title">
            {t.rich('title', { em: emphasis })}
          </Heading>
          <p className={styles.notFoundText}>{t('text')}</p>

          <form
            className={styles.notFoundSearch}
            action={getPathname({ href: '/properties', locale })}
            method="get"
            role="search"
            aria-label={t('searchLabel')}
          >
            <SelectField
              name="mode"
              label={t('mode')}
              placeholder={t('anyMode')}
              options={modes.map((mode) => ({ value: mode, label: tModes(mode) }))}
              defaultValue=""
            />
            <SelectField
              name="city"
              label={t('city')}
              placeholder={t('allCities')}
              options={cityValues.map((city) => ({ value: city, label: tCities(city) }))}
              defaultValue=""
            />
            <Button type="submit" className={styles.notFoundSubmit}>
              {t('submit')}
            </Button>
          </form>

          <div className={styles.notFoundActions}>
            <Button href="/" variant="outline">
              {t('home')}
            </Button>
            <Button
              href={whatsappUrl(brand.contact.whatsapp, t('whatsappMessage'))}
              variant="text"
              iconStart={<Icon icon={MessageCircle} />}
            >
              {t('advisor')}
            </Button>
          </div>

          <nav aria-label={t('linksLabel')}>
            <ul className={styles.notFoundLinks}>
              {links.map((link) => (
                <li key={link.key}>
                  <Link href={link.href} className={styles.notFoundLink}>
                    {t(`links.${link.key}`)}
                    <Icon icon={ArrowRight} size="sm" mirrorInRtl />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </section>
  );
}
