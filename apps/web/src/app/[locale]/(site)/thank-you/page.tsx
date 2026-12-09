import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { brand } from '@/brand.config';
import { ThankYou } from '@/components/sections/ThankYou';
import { thankYouForm } from '@/config/thankYou';
import type { Locale } from '@/i18n/routing';
import { whatsappUrl } from '@/lib/contact/whatsapp';

type ThankYouPageProps = {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ params }: ThankYouPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'thankYouPage.meta' });
  // A page reached only after sending a form: never in search results.
  return {
    title: t('title'),
    description: t('description'),
    robots: { index: false, follow: false },
  };
}

/**
 * Shared success page after a form: `/thank-you?form=viewing|stay|request|owner|contact`. The
 * forms thank people in place today; this page is for links and no-script fallbacks.
 */
export default async function ThankYouPage({ params, searchParams }: ThankYouPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [{ form }, t] = await Promise.all([
    searchParams,
    getTranslations({ locale, namespace: 'thankYouPage' }),
  ]);

  return (
    <ThankYou
      form={thankYouForm(form)}
      whatsappHref={whatsappUrl(brand.contact.whatsapp, t('whatsappMessage'))}
    />
  );
}
