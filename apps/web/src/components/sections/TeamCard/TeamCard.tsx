import { MessageCircle } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { advisorPhotos } from '@/config/photos';
import type { Locale } from '@/i18n/routing';
import type { Advisor } from '@/lib/data/schemas';
import { formatList, intlLocale } from '@/lib/format';
import styles from './TeamCard.module.scss';

type TeamCardProps = {
  advisor: Advisor;
  /** WhatsApp link with a message to this advisor already written. */
  whatsappHref: string;
};

/** One advisor: square portrait, name, role and cities, languages, WhatsApp. */
export function TeamCard({ advisor, whatsappHref }: TeamCardProps) {
  const t = useTranslations('aboutPage.team');
  const tRoles = useTranslations('advisorRoles');
  const tCities = useTranslations('cities');
  const locale = useLocale() as Locale;
  const languageNames = new Intl.DisplayNames([intlLocale(locale)], { type: 'language' });
  const languages = formatList(
    advisor.languages.map((code) => languageNames.of(code) ?? code),
    locale,
  );

  return (
    <article className={styles.teamCard}>
      <div className={styles.teamCardPortrait}>
        <ImagePlaceholder
          ratio="1:1"
          label={t('photoLabel', { name: advisor.fullName })}
          caption={t('photoCaption')}
          photo={advisorPhotos[advisor.name]}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
        />
      </div>
      <div className={styles.teamCardText}>
        <h3 className={styles.teamCardName}>{advisor.fullName}</h3>
        <p className={styles.teamCardRole}>
          {t('role', {
            role: tRoles(advisor.role),
            cities: formatList(
              advisor.cities.map((city) => tCities(city)),
              locale,
            ),
          })}
        </p>
        <p className={styles.teamCardLanguages}>{t('languages', { languages })}</p>
      </div>
      <Button
        href={whatsappHref}
        variant="outline"
        iconStart={<Icon icon={MessageCircle} />}
        aria-label={t('whatsappLabel', { name: advisor.name })}
        className={styles.teamCardButton}
      >
        {t('whatsapp', { name: advisor.name })}
      </Button>
    </article>
  );
}
