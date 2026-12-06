import { render, type RenderOptions } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import type { ReactElement } from 'react';
import ar from '@/messages/ar.json';
import en from '@/messages/en.json';
import fr from '@/messages/fr.json';
import { brand } from '@/brand.config';
import type { Locale } from '@/i18n/routing';

const messages = { en, fr, ar };

type Options = RenderOptions & { locale?: Locale };

/** Renders a component with the translations of one language (English by default). */
export function renderWithIntl(ui: ReactElement, { locale = 'en', ...options }: Options = {}) {
  return render(
    <NextIntlClientProvider locale={locale} messages={messages[locale]} timeZone={brand.timeZone}>
      <div dir={locale === 'ar' ? 'rtl' : 'ltr'}>{ui}</div>
    </NextIntlClientProvider>,
    options,
  );
}
