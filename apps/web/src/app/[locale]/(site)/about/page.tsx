import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { brand } from '@/brand.config';
import { AboutHero } from '@/components/sections/AboutHero';
import { AboutOffices } from '@/components/sections/AboutOffices';
import { AboutProcess } from '@/components/sections/AboutProcess';
import { AboutRules } from '@/components/sections/AboutRules';
import { AboutStory } from '@/components/sections/AboutStory';
import { AboutTeam } from '@/components/sections/AboutTeam';
import { AboutTimeline } from '@/components/sections/AboutTimeline';
import { TwoDoors } from '@/components/sections/TwoDoors';
import type { Locale } from '@/i18n/routing';
import { whatsappUrl } from '@/lib/contact/whatsapp';
import { getAboutContent } from '@/lib/data/about';
import { getAdvisors, getAgencyNumbers } from '@/lib/data/listings';
import { alternatesFor } from '@/lib/seo/alternates';

type AboutPageProps = { params: Promise<{ locale: Locale }> };

const path = '/about';

export async function generateMetadata({ params }: AboutPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'aboutPage.meta' });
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

/**
 * About: hero and numbers, the story, the rules (midnight), how we work (tabs per offer, anchor
 * `#how-we-work`), the team (anchor `#team`), the timeline, the offices and the two doors.
 */
export default async function AboutPage({ params }: AboutPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [numbers, advisors, content, tProcess] = await Promise.all([
    getAgencyNumbers(),
    getAdvisors(),
    getAboutContent(),
    getTranslations({ locale, namespace: 'aboutPage.process' }),
  ]);

  return (
    <>
      <AboutHero numbers={numbers} />
      <AboutStory />
      <AboutRules />
      <AboutProcess
        id="how-we-work"
        whatsappHref={whatsappUrl(brand.contact.whatsapp, tProcess('whatsappMessage'))}
      />
      <AboutTeam
        id="team"
        advisors={advisors}
        whatsappHref={(message) => whatsappUrl(brand.contact.whatsapp, message)}
      />
      <AboutTimeline events={content.timeline} />
      <AboutOffices />
      <TwoDoors />
    </>
  );
}
