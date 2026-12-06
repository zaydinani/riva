'use server';

import { checkNewsletter } from './newsletterRules';
import type { NewsletterState } from './newsletterState';

/**
 * Newsletter sign-up (server action). No mailing service is connected yet: the address is
 * accepted and only the event is logged (never the address itself). The API step will store it.
 */
export async function subscribeToNewsletter(
  _previous: NewsletterState,
  form: FormData,
): Promise<NewsletterState> {
  const check = checkNewsletter(form);
  if (check.kind === 'bot') return { status: 'success' };
  if (check.kind === 'invalid') {
    return { status: 'invalid', errors: check.errors, email: check.email };
  }
  try {
    console.info('newsletter.subscribe', { at: new Date().toISOString() });
    return { status: 'success' };
  } catch {
    return { status: 'failed', email: check.email };
  }
}
