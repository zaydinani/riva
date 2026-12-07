import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { brand } from '@/brand.config';
import { HomeRequestForm } from '@/components/forms/HomeRequestForm';
import { HomeRequestIntro } from '@/components/sections/HomeRequestIntro';
import type { Locale } from '@/i18n/routing';
import { whatsappUrl } from '@/lib/contact/whatsapp';
import { getListings } from '@/lib/data/listings';
import type { Mode } from '@/lib/data/schemas';
import { modeValues } from '@/lib/data/vocabulary';
import { alternatesFor } from '@/lib/seo/alternates';
import styles from './page.module.scss';

type FindHomePageProps = { params: Promise<{ locale: Locale }> };

const path = '/find-a-home';

export async function generateMetadata({ params }: FindHomePageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'findHome.meta' });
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

/** Used when an offer has fewer than two priced homes to measure. */
const fallbackRanges: Record<Mode, [number, number]> = {
  buy: [500_000, 20_000_000],
  rent: [4_000, 60_000],
  stay: [500, 10_000],
};

/** Rounds down (or up) to two significant digits: 1,632,000 → 1,600,000 (or 1,700,000). */
function roundTo2(value: number, direction: 'down' | 'up'): number {
  const magnitude = 10 ** Math.max(Math.floor(Math.log10(value)) - 1, 0);
  const round = direction === 'down' ? Math.floor : Math.ceil;
  return round(value / magnitude) * magnitude;
}

/** The budget slider's ends per offer: the lowest and highest prices on offer, rounded. */
async function budgetRanges(): Promise<Record<Mode, [number, number]>> {
  const listings = await getListings();
  return Object.fromEntries(
    modeValues.map((mode) => {
      const prices = listings
        .filter((listing) => listing.mode === mode)
        .flatMap((listing) => (listing.price === null ? [] : [listing.price]));
      const low = Math.min(...prices);
      const high = Math.max(...prices);
      return [
        mode,
        prices.length < 2 || low === high
          ? fallbackRanges[mode]
          : [roundTo2(low, 'down'), roundTo2(high, 'up')],
      ];
    }),
  ) as Record<Mode, [number, number]>;
}

/** "Find me a home": what the request is for on the start side, the 3-step form on the end side. */
export default async function FindHomePage({ params }: FindHomePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [ranges, t] = await Promise.all([
    budgetRanges(),
    getTranslations({ locale, namespace: 'findHome.success' }),
  ]);

  return (
    <div className={styles.findHome}>
      <HomeRequestIntro />
      <div className={styles.findHomeForm}>
        <HomeRequestForm
          budgetRanges={ranges}
          whatsappHref={whatsappUrl(brand.contact.whatsapp, t('whatsappMessage'))}
        />
      </div>
    </div>
  );
}
