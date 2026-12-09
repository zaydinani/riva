import { about } from '@/content/about';
import { aboutContentSchema, type AboutContent } from './schemas';

// Checked once at load: wrong content stops the build instead of reaching a page.
const content: AboutContent = aboutContentSchema.parse(about);

/** The About page's timeline (the API will serve it later). */
export async function getAboutContent(): Promise<AboutContent> {
  return content;
}
