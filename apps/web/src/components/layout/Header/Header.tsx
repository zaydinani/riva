import clsx from 'clsx';
import { ArrowUpRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Icon } from '@/components/ui/Icon';
import { Logo } from '@/components/ui/Logo';
import { advisorHref, listPropertyHref, mainNav } from '@/config/navigation';
import { Link } from '@/i18n/navigation';
import { MobileMenu } from '../MobileMenu';
import { WhatsAppButton } from '../WhatsAppButton';
import { HeaderNavLink } from './HeaderNavLink';
import { HeaderScroll } from './HeaderScroll';
import styles from './Header.module.scss';

type HeaderProps = {
  /**
   * `default` = white bar with a bottom line (inner pages); `overlay` = transparent with white
   * text, laid over the home hero photo.
   */
  variant?: 'default' | 'overlay';
};

/**
 * Site header. From 1280px: logo on the start side, Buy · Rent · Short stays · About centred on
 * the page, List your property · Talk to an advisor on the end side. Below: logo · WhatsApp ·
 * menu. The language links live in the mobile menu and the footer (owner, 2026-12-12).
 * It slides away when the visitor starts scrolling, then comes back and stays on top
 * (`HeaderScroll`).
 */
export function Header({ variant = 'default' }: HeaderProps) {
  const t = useTranslations('layout');
  const inverse = variant === 'overlay';
  const tone = inverse ? 'inverse' : 'default';

  return (
    <header className={clsx(styles.header, inverse && styles.headerOverlay)} data-variant={variant}>
      <div className={styles.headerInner}>
        <Link href="/" prefetch={false} className={styles.headerLogo} aria-label={t('homeLabel')}>
          <Logo tone={tone} />
        </Link>

        <nav aria-label={t('nav.label')} className={styles.headerNav}>
          <ul className={styles.headerNavList}>
            {mainNav.map((link) => (
              <li key={link.key}>
                <HeaderNavLink href={link.href} className={styles.headerNavLink}>
                  {t(`nav.${link.key}`)}
                </HeaderNavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.headerActions}>
          <Link href={listPropertyHref} className={styles.headerListLink}>
            {t('listProperty')}
          </Link>
          <Link href={advisorHref} className={styles.headerAdvisor}>
            <span className={styles.headerAdvisorDot} aria-hidden="true" />
            {t('talkToAdvisor')}
            <span className={styles.headerAdvisorArrow} aria-hidden="true">
              <Icon icon={ArrowUpRight} size="sm" mirrorInRtl />
            </span>
          </Link>
        </div>

        <div className={styles.headerCompact}>
          <WhatsAppButton placement="header" tone={tone} />
          <MobileMenu tone={tone} />
        </div>
      </div>
      <HeaderScroll />
    </header>
  );
}
