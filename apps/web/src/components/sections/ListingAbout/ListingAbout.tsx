import { useLocale, useTranslations } from 'next-intl';
import { emphasis } from '@/components/ui/Heading';
import type { Locale } from '@/i18n/routing';
import { localize } from '@/lib/data/listingText';
import type { Localized, Mode } from '@/lib/data/schemas';
import { PropertyBlock } from '../PropertyBlock';
import styles from './ListingAbout.module.scss';

type ListingAboutProps = {
  mode: Mode;
  /** Paragraphs, in order. */
  description: Localized[];
};

/** "About this home" (or "About this stay"): the agency's own description. */
export function ListingAbout({ mode, description }: ListingAboutProps) {
  const t = useTranslations('property.about');
  const locale = useLocale() as Locale;
  return (
    <PropertyBlock
      titleId="about-title"
      title={t.rich(mode === 'stay' ? 'stay' : 'home', { em: emphasis })}
    >
      <div className={styles.listingAbout}>
        {description.map((paragraph, index) => (
          <p key={index}>{localize(paragraph, locale)}</p>
        ))}
      </div>
    </PropertyBlock>
  );
}
