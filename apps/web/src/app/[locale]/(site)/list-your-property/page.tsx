import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { brand } from '@/brand.config';
import { ValuationForm } from '@/components/forms/ValuationForm';
import { OwnerBenefits } from '@/components/sections/OwnerBenefits';
import { OwnerFaq } from '@/components/sections/OwnerFaq';
import { OwnerHero } from '@/components/sections/OwnerHero';
import { OwnerHowItWorks } from '@/components/sections/OwnerHowItWorks';
import { OwnerIntentProvider } from '@/components/sections/OwnerIntent';
import { OwnerQuote } from '@/components/sections/OwnerQuote';
import { OwnerValuation } from '@/components/sections/OwnerValuation';
import type { Locale } from '@/i18n/routing';
import { whatsappUrl } from '@/lib/contact/whatsapp';
import { getOwnerTerms } from '@/lib/data/owners';
import { alternatesFor } from '@/lib/seo/alternates';

type ListPropertyPageProps = { params: Promise<{ locale: Locale }> };

const path = '/list-your-property';
const valuationId = 'valuation';

export async function generateMetadata({ params }: ListPropertyPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'listProperty.meta' });
  const alternates = alternatesFor(path, locale);
  const title = t('title');
  const description = t('description');
  return {
    title,
    description,
    alternates,
    openGraph: { type: 'website', title, description, url: alternates.canonical, locale },
  };
}

/**
 * "List your property": hero and numbers, how it works (Sell / Rent out / Short stays, with the
 * fee), what owners get, an owner's words, the free valuation form and the owners' questions.
 * The switch and the form share the owner's choice through `OwnerIntentProvider`.
 */
export default async function ListPropertyPage({ params }: ListPropertyPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [terms, tHero, tSuccess] = await Promise.all([
    getOwnerTerms(),
    getTranslations({ locale, namespace: 'listProperty.hero' }),
    getTranslations({ locale, namespace: 'listProperty.success' }),
  ]);
  const hours = terms.numbers.valuationHours;

  return (
    <OwnerIntentProvider>
      <OwnerHero
        numbers={terms.numbers}
        whatsappHref={whatsappUrl(brand.contact.whatsapp, tHero('whatsappMessage'))}
        valuationId={valuationId}
      />
      <OwnerHowItWorks fees={terms.fees} />
      <OwnerBenefits />
      <OwnerQuote />
      <OwnerValuation id={valuationId} callbackHours={hours}>
        <ValuationForm
          callbackHours={hours}
          whatsappHref={whatsappUrl(brand.contact.whatsapp, tSuccess('whatsappMessage'))}
        />
      </OwnerValuation>
      <OwnerFaq />
    </OwnerIntentProvider>
  );
}
