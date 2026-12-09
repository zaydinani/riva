import type { ReactNode } from 'react';
import { CookieBanner } from '../CookieBanner';
import { Footer } from '../Footer';
import { Header } from '../Header';
import { MotionObserver } from '../MotionObserver';
import { SkipLink } from '../SkipLink';
import { WhatsAppButton } from '../WhatsAppButton';

type SiteFrameProps = {
  /** `overlay` lays a transparent header over the page's first section (home hero). */
  headerVariant?: 'default' | 'overlay';
  children: ReactNode;
};

/**
 * Everything around a page: skip link, header, <main id="main"> (pages render inside it),
 * footer, the floating WhatsApp button, the cookie notice and the scroll-in animations.
 */
export function SiteFrame({ headerVariant = 'default', children }: SiteFrameProps) {
  return (
    <>
      <SkipLink />
      <Header variant={headerVariant} />
      {/* tabIndex lets the skip link move focus here in every browser. */}
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <Footer />
      <WhatsAppButton />
      <CookieBanner />
      <MotionObserver />
    </>
  );
}
