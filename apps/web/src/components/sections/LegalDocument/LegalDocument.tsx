import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { Alert } from '@/components/ui/Alert';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading } from '@/components/ui/Heading';
import { legalDocs } from '@/config/legal';
import { Link } from '@/i18n/navigation';
import styles from './LegalDocument.module.scss';

type LegalDocumentProps = {
  /** Which entry of the document switch is the current page (`data-request` for the form). */
  current: string;
  /** The H1. */
  title: ReactNode;
  /** Text under the title. */
  intro: ReactNode;
  /** Numbered sections, for the contents list; none for the data request form. */
  sections?: readonly { id: string; title: string }[];
  /** The document's body. */
  children: ReactNode;
};

/**
 * Frame of every legal page (approved design): the document switch and the contents list on the
 * start side, the document with its "template text" notice beside them. The document comes first
 * in the HTML, so on phones the title is at the top and the switch follows the text.
 */
export function LegalDocument({ current, title, intro, sections, children }: LegalDocumentProps) {
  const t = useTranslations('legalPage');
  const switchItems = [
    ...legalDocs.map((doc) => ({
      href: `/legal/${doc.slug}`,
      id: doc.slug,
      label: t(`docs.${doc.key}.title`),
    })),
    { href: '/legal/data-request', id: 'data-request', label: t('shared.dataRequest') },
  ];

  return (
    <div className={styles.legalDocument}>
      <div className={styles.legalDocumentInner}>
        <article className={styles.legalDocumentBody} aria-labelledby="legal-title">
          <Eyebrow dash>{t('shared.eyebrow')}</Eyebrow>
          <Heading as="h1" size="4xl" id="legal-title">
            {title}
          </Heading>
          <p className={styles.legalDocumentIntro}>{intro}</p>
          <Alert tone="info" title={t('shared.noticeTitle')}>
            {t('shared.notice')}
          </Alert>
          {children}
        </article>
        <aside className={styles.legalDocumentAside}>
          <nav aria-label={t('shared.switchLabel')}>
            <ul className={styles.legalDocumentSwitch}>
              {switchItems.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    aria-current={item.id === current ? 'page' : undefined}
                    className={styles.legalDocumentSwitchLink}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          {sections && sections.length > 0 && (
            <nav aria-label={t('shared.contents')} className={styles.legalDocumentContents}>
              <p className={styles.legalDocumentContentsTitle}>{t('shared.contents')}</p>
              <ol className={styles.legalDocumentContentsList}>
                {sections.map((section) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`}>{section.title}</a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
        </aside>
      </div>
    </div>
  );
}
