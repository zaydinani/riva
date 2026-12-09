import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { LegalDocument } from '@/components/sections/LegalDocument';
import { LegalSections } from '@/components/sections/LegalSections';
import { findLegalDoc, legalDocs } from '@/config/legal';
import type { Locale } from '@/i18n/routing';
import { alternatesFor } from '@/lib/seo/alternates';

type LegalPageProps = { params: Promise<{ locale: Locale; doc: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return legalDocs.map((doc) => ({ doc: doc.slug }));
}

export async function generateMetadata({ params }: LegalPageProps): Promise<Metadata> {
  const { locale, doc: slug } = await params;
  const doc = findLegalDoc(slug);
  if (!doc) return {};
  const t = await getTranslations({ locale, namespace: 'legalPage' });
  const alternates = alternatesFor(`/legal/${doc.slug}`, locale);
  const title = t(`docs.${doc.key}.title`);
  const description = t('shared.metaDescription', { title });
  return {
    title,
    description,
    alternates,
    openGraph: { type: 'website', title, description, url: alternates.canonical, locale },
  };
}

/** One legal document: switch, contents, template notice and numbered sections. */
export default async function LegalPage({ params }: LegalPageProps) {
  const { locale, doc: slug } = await params;
  setRequestLocale(locale);
  const doc = findLegalDoc(slug);
  if (!doc) notFound();
  const t = await getTranslations({ locale, namespace: 'legalPage' });
  const text = (key: string) => t(`docs.${doc.key}.${key}` as never);

  return (
    <LegalDocument
      current={doc.slug}
      title={text('title')}
      intro={text('intro')}
      sections={doc.sections.map((key) => ({
        id: `${doc.slug}-${key}`,
        title: text(`sections.${key}.title`),
      }))}
    >
      <LegalSections doc={doc} />
    </LegalDocument>
  );
}
