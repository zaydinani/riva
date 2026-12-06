import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { env } from '@/lib/env';

export const metadata: Metadata = {
  metadataBase: new URL(env.NEXT_PUBLIC_SITE_URL),
  title: 'Riva',
  robots: { index: false, follow: false },
};

/**
 * Temporary root layout for the setup step.
 * Step 2 replaces it with the /[locale] layout (fonts, translations, RTL).
 */
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
