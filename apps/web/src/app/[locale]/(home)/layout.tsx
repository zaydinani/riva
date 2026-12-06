import type { ReactNode } from 'react';
import { setRequestLocale } from 'next-intl/server';
import { SiteFrame } from '@/components/layout/SiteFrame';
import type { Locale } from '@/i18n/routing';

type HomeLayoutProps = { children: ReactNode; params: Promise<{ locale: string }> };

/** Home: the header lies transparent over the hero. */
export default async function HomeLayout({ children, params }: HomeLayoutProps) {
  // Every layout sets the locale too, or its server components fall back to English.
  setRequestLocale((await params).locale as Locale);
  return <SiteFrame headerVariant="overlay">{children}</SiteFrame>;
}
