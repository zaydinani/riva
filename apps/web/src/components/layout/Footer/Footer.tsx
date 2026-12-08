import { useTranslations } from 'next-intl';
import { brand } from '@/brand.config';
import { Logo } from '@/components/ui/Logo';
import { Shoreline } from '@/components/ui/Shoreline';
import { footerAgency, footerCities, footerExplore, legalNav } from '@/config/navigation';
import { Link } from '@/i18n/navigation';
import { whatsappUrl } from '@/lib/contact/whatsapp';
import { LanguageSwitcher } from '../LanguageSwitcher';
import styles from './Footer.module.scss';

/** Social profiles from brand.config, in this order; names are the same in every language. */
const socialNetworks = ['instagram', 'facebook', 'linkedin'] as const;
const socialNames = { instagram: 'Instagram', facebook: 'Facebook', linkedin: 'LinkedIn' } as const;

/** brand.config day ranges → message keys. */
const dayKeys = { 'mon-fri': 'monFri', sat: 'sat' } as const;

type FooterProps = {
  /** Year in the © line; defaults to the current year. */
  year?: number;
};

/**
 * Site footer: the full shoreline, the logo and the agency's promise, Explore (offers, then the
 * city pages) / Agency /
 * Contact columns (offices, WhatsApp, email, hours and social links from brand.config), then ©, legal links
 * and the language switch.
 */
export function Footer({ year = new Date().getFullYear() }: FooterProps) {
  const t = useTranslations('layout.footer');
  const tNav = useTranslations('layout.nav');
  const tCities = useTranslations('cities');
  const { contact, identity } = brand;

  return (
    <footer className={styles.footer}>
      <div className={styles.footerShoreline}>
        <Shoreline variant="wide" />
      </div>

      <div className={styles.footerGrid}>
        <div className={styles.footerBrand}>
          <Link href="/" prefetch={false} className={styles.footerLogo} aria-label={t('homeLabel')}>
            <Logo />
          </Link>
          <p className={styles.footerPromise}>{t('promise')}</p>
        </div>

        <nav aria-labelledby="footer-explore" className={styles.footerColumn}>
          <h2 id="footer-explore" className={styles.footerHeading}>
            {t('explore')}
          </h2>
          <ul className={styles.footerList}>
            {footerExplore.map((link) => (
              <li key={link.key}>
                <Link href={link.href} className={styles.footerLink}>
                  {link.key === 'newListings' ? t('newListings') : tNav(link.key)}
                </Link>
              </li>
            ))}
            {footerCities.map((link) => (
              <li key={link.city}>
                <Link href={link.href} className={styles.footerLink}>
                  {tCities(link.city)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="footer-agency" className={styles.footerColumn}>
          <h2 id="footer-agency" className={styles.footerHeading}>
            {t('agency')}
          </h2>
          <ul className={styles.footerList}>
            {footerAgency.map((link) => (
              <li key={link.key}>
                <Link href={link.href} className={styles.footerLink}>
                  {t(link.key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.footerColumn}>
          <h2 className={styles.footerHeading}>{t('contact')}</h2>
          <address className={styles.footerContact}>
            <ul className={styles.footerList}>
              {contact.offices.map((office) => (
                <li key={office.city}>
                  {t('office', {
                    street: office.street,
                    city: tCities(office.city),
                  })}
                </li>
              ))}
            </ul>
            <a
              href={whatsappUrl(contact.whatsapp)}
              className={styles.footerLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>
                {t('whatsapp')} <span dir="ltr">{contact.whatsappDisplay}</span>
              </span>
            </a>
            <a href={`mailto:${contact.email}`} className={styles.footerLink}>
              {contact.email}
            </a>
            <ul className={styles.footerHours}>
              {contact.hours.map((slot) => (
                <li key={slot.days}>
                  {t(`days.${dayKeys[slot.days]}`)}{' '}
                  <span dir="ltr">
                    {slot.opens}–{slot.closes}
                  </span>
                </li>
              ))}
            </ul>
          </address>
          <ul className={styles.footerSocial} aria-label={t('social')}>
            {socialNetworks.map((network) => (
              <li key={network}>
                <a
                  href={contact.social[network]}
                  className={styles.footerLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {socialNames[network]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={styles.footerBottom}>
        <p className={styles.footerCopyright}>
          {t('copyright', { year: String(year), company: identity.legalName })}
        </p>
        <nav aria-label={t('legal')}>
          <ul className={styles.footerLegal}>
            {legalNav.map((link) => (
              <li key={link.key}>
                <Link href={link.href} className={styles.footerLegalLink}>
                  {t(`legalLinks.${link.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <LanguageSwitcher />
      </div>
    </footer>
  );
}
