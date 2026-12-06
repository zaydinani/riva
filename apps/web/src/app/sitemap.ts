import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { alternatesFor } from '@/lib/seo/alternates';

/** Pages that exist today; each new page adds its path here when it is built. */
const paths = ['/', '/properties'] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((path) =>
    routing.locales.map((locale) => {
      const { canonical, languages } = alternatesFor(path, locale);
      return { url: canonical, alternates: { languages }, changeFrequency: 'weekly', priority: 1 };
    }),
  );
}
