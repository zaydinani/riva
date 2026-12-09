import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { brand } from '@/brand.config';
import { ContactForm } from '@/components/forms/ContactForm';
import { ContactHero } from '@/components/sections/ContactHero';
import { ContactMessage } from '@/components/sections/ContactMessage';
import { ContactOffices } from '@/components/sections/ContactOffices';
import type { Locale } from '@/i18n/routing';
import { whatsappUrl } from '@/lib/contact/whatsapp';
import { getContactContent } from '@/lib/data/contact';
import { getCityAdvisors } from '@/lib/data/listings';
import { cityValues } from '@/lib/data/vocabulary';
import { alternatesFor } from '@/lib/seo/alternates';

type ContactPageProps = { params: Promise<{ locale: Locale }> };

const path = '/contact';

export async function generateMetadata({ params }: ContactPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'contactPage.meta' });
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

/** Contact: the quick ways in, the three offices in full, and the message form with train times. */
export default async function ContactPage({ params }: ContactPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [content, cityAdvisors, t] = await Promise.all([
    getContactContent(),
    Promise.all(cityValues.map(async (city) => [city, (await getCityAdvisors(city))[0]] as const)),
    getTranslations({ locale, namespace: 'contactPage' }),
  ]);
  const whatsapp = (message: string) => whatsappUrl(brand.contact.whatsapp, message);

  return (
    <>
      <ContactHero whatsappHref={whatsapp(t('hero.whatsappMessage'))} />
      <ContactOffices advisors={Object.fromEntries(cityAdvisors)} whatsappHref={whatsapp} />
      <ContactMessage trains={content.trains}>
        <ContactForm whatsappHref={whatsapp(t('success.whatsappMessage'))} />
      </ContactMessage>
    </>
  );
}
