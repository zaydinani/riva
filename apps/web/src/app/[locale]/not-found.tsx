import { useTranslations } from 'next-intl';
import { SiteFrame } from '@/components/layout/SiteFrame';
import { NotFoundView } from '@/components/sections/NotFoundView';

/**
 * The site's own 404, in the visitor's language: unknown addresses (through `[...rest]`) and
 * pages that call `notFound()` (unknown homes, cities, legal documents). It sits above the
 * `(site)` layout, so it brings its own header and footer.
 */
export default function NotFound() {
  const t = useTranslations('notFound.meta');
  const tSite = useTranslations('metadata');
  return (
    <SiteFrame>
      {/* not-found pages take no metadata export; React places this <title> in the head. */}
      <title>{`${t('title')} — ${tSite('siteName')}`}</title>
      <NotFoundView />
    </SiteFrame>
  );
}
