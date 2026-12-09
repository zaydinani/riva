'use client';

import clsx from 'clsx';
import { useLocale, useTranslations } from 'next-intl';
import { Fragment } from 'react';
import { Link, usePathname } from '@/i18n/navigation';
import { routing, type Locale } from '@/i18n/routing';
import styles from './LanguageSwitcher.module.scss';

/** Short form shown in every language (the Arabic one is the letter ʿayn). */
const shortNames = { en: 'EN', fr: 'FR', ar: 'ع' } as const;

type LanguageSwitcherProps = {
  /** `inverse` = white, over the home hero. */
  tone?: 'default' | 'inverse';
  /** `lg` = bigger links, for the mobile menu. */
  size?: 'md' | 'lg';
  /** Called after a language is picked (the mobile menu closes itself). */
  onSelect?: () => void;
  className?: string;
};

/**
 * EN · FR · ع. Each link opens the same page in the other language (the path is kept, slugs are
 * the same in every language). Links carry `lang` and `hreflang`; the current one has
 * `aria-current`. Each name is also given in full for screen readers ("FR Français").
 */
export function LanguageSwitcher({
  tone = 'default',
  size = 'md',
  onSelect,
  className,
}: LanguageSwitcherProps) {
  const t = useTranslations('common');
  const tLayout = useTranslations('layout');
  const locale = useLocale();
  const pathname = usePathname();

  return (
    <div
      role="group"
      aria-label={tLayout('language')}
      className={clsx(
        styles.languageSwitcher,
        tone === 'inverse' && styles.languageSwitcherInverse,
        size === 'lg' && styles.languageSwitcherLg,
        className,
      )}
    >
      {routing.locales.map((code, index) => (
        <Fragment key={code}>
          {index > 0 && (
            <span className={styles.languageSwitcherDot} aria-hidden="true">
              ·
            </span>
          )}
          <Link
            href={pathname}
            locale={code}
            // The same page in another language: fetched only when chosen, never in advance.
            prefetch={false}
            lang={code}
            hrefLang={code}
            aria-current={code === locale ? 'true' : undefined}
            className={clsx(
              styles.languageSwitcherLink,
              (code as Locale) === 'ar' && styles.languageSwitcherLinkArabic,
            )}
            onClick={onSelect}
          >
            <span aria-hidden="true">{shortNames[code]}</span>{' '}
            <span className={styles.languageSwitcherFullName}>{t(`languages.${code}`)}</span>
          </Link>
        </Fragment>
      ))}
    </div>
  );
}
