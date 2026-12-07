import { ownerTerms } from '@/content/owners';
import { ownerTermsSchema, type OwnerTerms } from './schemas';

// Checked once at load: wrong content stops the build instead of reaching a page.
const terms: OwnerTerms = ownerTermsSchema.parse(ownerTerms);

/** The owner page's numbers and fees (the API will serve them later). */
export async function getOwnerTerms(): Promise<OwnerTerms> {
  return terms;
}
