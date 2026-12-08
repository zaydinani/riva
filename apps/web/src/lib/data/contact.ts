import { contact } from '@/content/contact';
import { contactContentSchema, type ContactContent } from './schemas';

// Checked once at load: wrong content stops the build instead of reaching a page.
const content: ContactContent = contactContentSchema.parse(contact);

/** The Contact page's train times (the API will serve them later). */
export async function getContactContent(): Promise<ContactContent> {
  return content;
}
