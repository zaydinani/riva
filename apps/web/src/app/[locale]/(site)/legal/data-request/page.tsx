import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { DataRequestForm } from '@/components/forms/DataRequestForm';
import { emphasis } from '@/components/ui/Heading';
import { LegalDocument } from '@/components/sections/LegalDocument';
import type { Locale } from '@/i18n/routing';
import { alternatesFor } from '@/lib/seo/alternates';

type DataRequestPageProps = { params: Promise<{ locale: Locale }> };

const path = '/legal/data-request';

export async function generateMetadata({ params }: DataRequestPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'legalPage.dataRequest.meta' });
  const alternates = alternatesFor(path, locale);
  return { title: t('title'), description: t('description'), alternates };
}

/** Data request: the legal frame with the form in place of the sections. */
export default async function DataRequestPage({ params }: DataRequestPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'legalPage.dataRequest' });

  return (
    <LegalDocument
      current="data-request"
      title={t.rich('title', { em: emphasis })}
      intro={t('text')}
    >
      <DataRequestForm />
    </LegalDocument>
  );
}
