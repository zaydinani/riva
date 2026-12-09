import { MessageCircle } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { brand } from '@/brand.config';
import { Button } from '@/components/ui/Button';
import { emphasis } from '@/components/ui/Heading';
import { Icon } from '@/components/ui/Icon';
import type { Advisor, City } from '@/lib/data/schemas';
import { OfficeCard } from '../OfficeCard';
import { SectionIntro } from '../SectionIntro';
import styles from './ContactOffices.module.scss';

type ContactOfficesProps = {
  /** The advisor who answers for each office (the city's sales advisor). */
  advisors: Partial<Record<City, Advisor>>;
  /** wa.me link for a written message. */
  whatsappHref: (message: string) => string;
};

/** The three offices in full: photo, address, hours, phone, advisor, directions and WhatsApp. */
export function ContactOffices({ advisors, whatsappHref }: ContactOfficesProps) {
  const t = useTranslations('contactPage.offices');
  const tCities = useTranslations('cities');
  const tRoles = useTranslations('advisorRoles');
  const { phone } = brand.contact;

  return (
    <section className={styles.contactOffices} aria-labelledby="contact-offices-title">
      <div className={styles.contactOfficesInner}>
        <SectionIntro
          eyebrow={t('eyebrow')}
          title={t.rich('title', { em: emphasis })}
          titleId="contact-offices-title"
          text={t('text')}
        />
        <ul className={styles.contactOfficesList}>
          {brand.contact.offices.map((office) => {
            const city = tCities(office.city);
            const advisor = advisors[office.city];
            return (
              <li key={office.city}>
                <OfficeCard
                  office={office}
                  photo={{ label: t('photoLabel', { city }), caption: t('photoCaption') }}
                  actions={
                    <Button
                      href={whatsappHref(t('whatsappMessage', { city }))}
                      variant="outline"
                      iconStart={<Icon icon={MessageCircle} />}
                      aria-label={t('whatsappLabel', { city })}
                    >
                      {t('whatsapp')}
                    </Button>
                  }
                >
                  <dl className={styles.contactOfficesDetails}>
                    <div>
                      <dt>{t('phone')}</dt>
                      <dd>
                        <a href={`tel:${phone.replace(/\s/g, '')}`} dir="ltr">
                          {phone}
                        </a>
                      </dd>
                    </div>
                    {advisor && (
                      <div>
                        <dt>{t('advisor')}</dt>
                        <dd>
                          {advisor.fullName}, {tRoles(advisor.role)}
                        </dd>
                      </div>
                    )}
                  </dl>
                </OfficeCard>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
