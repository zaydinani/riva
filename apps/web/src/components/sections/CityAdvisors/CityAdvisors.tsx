import { MessageCircle } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/Button';
import { emphasis } from '@/components/ui/Heading';
import { Icon } from '@/components/ui/Icon';
import type { Advisor, City } from '@/lib/data/schemas';
import { AdvisorCard } from '../AdvisorCard';
import { SectionIntro } from '../SectionIntro';
import styles from './CityAdvisors.module.scss';

type CityAdvisorsProps = {
  city: City;
  /** The city's advisors, sales first (the main card), then rentals and stays. */
  advisors: Advisor[];
  /** Builds the WhatsApp link for a message to the main advisor. */
  whatsappHref: (message: string) => string;
};

/** "Who knows Tangier": the city's sales advisor in full, the others on one line each. */
export function CityAdvisors({ city, advisors, whatsappHref }: CityAdvisorsProps) {
  const t = useTranslations('cityPage.advisors');
  const tCities = useTranslations('cities');
  const [main, ...others] = advisors;
  if (!main) return null;
  const name = tCities(city);
  const firstName = main.name;

  return (
    <section className={styles.cityAdvisors} aria-labelledby="city-advisors-title">
      <div className={styles.cityAdvisorsInner}>
        <SectionIntro
          eyebrow={t('eyebrow')}
          title={t.rich('title', { city: name, em: emphasis })}
          titleId="city-advisors-title"
          text={t('text')}
        />
        <div className={styles.cityAdvisorsPeople}>
          <AdvisorCard advisor={main} roleLabel={t('sales', { city: name })} />
          <Button
            href={whatsappHref(t('whatsappMessage', { name: firstName, city: name }))}
            iconStart={<Icon icon={MessageCircle} />}
          >
            {t('whatsapp', { name: firstName })}
          </Button>
          {others.length > 0 && (
            <div className={styles.cityAdvisorsOthers}>
              <h3 className={styles.cityAdvisorsOthersTitle}>{t('others', { city: name })}</h3>
              <ul className={styles.cityAdvisorsList}>
                {others.map((advisor) => (
                  <li key={advisor.name}>
                    <AdvisorCard advisor={advisor} variant="compact" />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
