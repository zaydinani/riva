import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import type { LegalDoc } from '@/config/legal';
import styles from './LegalSections.module.scss';

type LegalSectionsProps = { doc: LegalDoc };

/** A legal document's numbered sections; the privacy policy ends with the data request link. */
export function LegalSections({ doc }: LegalSectionsProps) {
  const t = useTranslations('legalPage');
  // Keys come from config; the texts are typed per document: read them loosely.
  const text = (key: string) => t(`docs.${doc.key}.sections.${key}` as never);

  return (
    <div className={styles.legalSections}>
      <p className={styles.legalSectionsUpdated}>
        {t('shared.updated', { date: t('shared.date') })}
      </p>
      <ol className={styles.legalSectionsList}>
        {doc.sections.map((key, index) => (
          <li key={key} id={`${doc.slug}-${key}`} className={styles.legalSectionsItem}>
            <h2 className={styles.legalSectionsTitle}>
              <span className={styles.legalSectionsNumber}>{index + 1}.</span>{' '}
              {text(`${key}.title`)}
            </h2>
            <p className={styles.legalSectionsText}>{text(`${key}.text`)}</p>
          </li>
        ))}
      </ol>
      {doc.slug === 'privacy' && (
        <Link href="/legal/data-request" className={styles.legalSectionsLink}>
          {t('shared.dataRequestCta')}
        </Link>
      )}
    </div>
  );
}
