import type { ReactNode } from 'react';
import { setRequestLocale } from 'next-intl/server';
import { SiteFrame } from '@/components/layout/SiteFrame';
import type { Locale } from '@/i18n/routing';

type SiteLayoutProps = { children: ReactNode; params: Promise<{ locale: string }> };

/** Every page except home: the white header. */
export default async function SiteLayout({ children, params }: SiteLayoutProps) {
  // Every layout sets the locale too, or its server components fall back to English.
  setRequestLocale((await params).locale as Locale);
  return <SiteFrame>{children}</SiteFrame>;
}
