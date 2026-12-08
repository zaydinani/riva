import { ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { brand } from '@/brand.config';
import { emphasis } from '@/components/ui/Heading';
import { Icon } from '@/components/ui/Icon';
import { Link } from '@/i18n/navigation';
import { OfficeCard } from '../OfficeCard';
import { SectionIntro } from '../SectionIntro';
import styles from './AboutOffices.module.scss';

/** "Our three offices": a short card per office (brand.config) and a link to Contact. */
export function AboutOffices() {
  const t = useTranslations('aboutPage.offices');
  return (
    <section className={styles.aboutOffices} aria-labelledby="about-offices-title">
      <div className={styles.aboutOfficesInner}>
        <div className={styles.aboutOfficesHead}>
          <SectionIntro
            eyebrow={t('eyebrow')}
            title={t.rich('title', { em: emphasis })}
            titleId="about-offices-title"
            text={t('text')}
          />
          <Link href="/contact" className={styles.aboutOfficesMore}>
            {t('contact')}
            <Icon icon={ArrowRight} size="sm" mirrorInRtl />
          </Link>
        </div>
        <ul className={styles.aboutOfficesList}>
          {brand.contact.offices.map((office) => (
            <li key={office.city}>
              <OfficeCard office={office} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
