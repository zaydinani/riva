import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { brandCssVariables, fontClassNames } from '@/brand.config';
import { CookieBanner } from '@/components/layout/CookieBanner';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { SkipLink } from '@/components/layout/SkipLink';
import { WhatsAppButton } from '@/components/layout/WhatsAppButton';
import { localeDirection, routing } from '@/i18n/routing';
import { env } from '@/lib/env';
import '@/styles/globals.scss';

type LocaleLayoutProps = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LocaleLayoutProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: 'metadata' });

  return {
    metadataBase: new URL(env.NEXT_PUBLIC_SITE_URL),
    title: { default: t('title'), template: `%s — ${t('siteName')}` },
    description: t('description'),
    // Kept out of search engines until the pages are built (removed in step 5).
    robots: { index: false, follow: false },
  };
}

/**
 * Root layout for every page: language and direction on <html>, brand variables, fonts
 * (Arabic families only on /ar), the translations used by client components, and the site
 * frame: skip link, header, <main id="main"> (pages render inside it), footer, the floating
 * WhatsApp button and the cookie notice.
 */
export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <html lang={locale} dir={localeDirection(locale)} className={fontClassNames(locale)}>
      <head>
        <style dangerouslySetInnerHTML={{ __html: brandCssVariables() }} />
      </head>
      <body>
        <NextIntlClientProvider>
          <SkipLink />
          <Header />
          {/* tabIndex lets the skip link move focus here in every browser. */}
          <main id="main" tabIndex={-1}>
            {children}
          </main>
          <Footer />
          <WhatsAppButton />
          <CookieBanner />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
