import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { brand } from '@/brand.config';
import { FaqCta } from '@/components/sections/FaqCta';
import { FaqGroup } from '@/components/sections/FaqGroup';
import { FaqHero } from '@/components/sections/FaqHero';
import { faqGroups, faqGroupValues } from '@/config/faq';
import type { Locale } from '@/i18n/routing';
import { whatsappUrl } from '@/lib/contact/whatsapp';
import { alternatesFor } from '@/lib/seo/alternates';
import { faqJsonLd, serializeJsonLd } from '@/lib/seo/jsonLd';

type FaqPageProps = { params: Promise<{ locale: Locale }> };

const path = '/faq';

export async function generateMetadata({ params }: FaqPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'faqPage.meta' });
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

/** FAQ: links to the four groups, the questions in accordions, FAQPage JSON-LD, then WhatsApp. */
export default async function FaqPage({ params }: FaqPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [t, tFaq] = await Promise.all([
    getTranslations({ locale, namespace: 'faqPage' }),
    getTranslations({ locale, namespace: 'faq' }),
  ]);
  const jsonLd = faqJsonLd(
    faqGroupValues.flatMap((group) =>
      faqGroups[group].map((key) => ({
        question: tFaq(`${group}.items.${key}.question` as never),
        answer: tFaq(`${group}.items.${key}.answer` as never),
      })),
    ),
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <FaqHero />
      {faqGroupValues.map((group) => (
        <FaqGroup key={group} group={group} />
      ))}
      <FaqCta whatsappHref={whatsappUrl(brand.contact.whatsapp, t('cta.whatsappMessage'))} />
    </>
  );
}
