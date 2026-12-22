import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { brandCssVariables, fontClassNames } from '@/brand.config';
import { pickClientMessages } from '@/i18n/clientMessages';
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
  };
}

/**
 * Root layout for every page: language and direction on <html>, brand variables, fonts
 * (Arabic families only on /ar) and the translations used by client components. The site
 * frame (header, main, footer…) comes from the route groups: `(home)` with the header over
 * the hero, `(site)` with the white header.
 */
export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const messages = pickClientMessages(await getMessages());

  return (
    // data-scroll-behavior: Next turns the page's smooth scrolling off while it changes page,
    // so a new page starts at its very top instead of one header height lower.
    <html
      lang={locale}
      dir={localeDirection(locale)}
      className={fontClassNames(locale)}
      data-scroll-behavior="smooth"
    >
      <head>
        <style dangerouslySetInnerHTML={{ __html: brandCssVariables() }} />
      </head>
      <body>
        <NextIntlClientProvider messages={messages}>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
