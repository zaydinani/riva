/*
 * What the newsletter form answers. Kept apart from the rules (which use zod) so the browser
 * bundle of the form doesn't carry the validation library.
 */

/** Error values are message keys under `home.newsletter.errors`. */
export type NewsletterState =
  | { status: 'idle' }
  | { status: 'success' }
  | { status: 'invalid'; errors: { email?: 'email'; consent?: 'consent' }; email: string }
  | { status: 'failed'; email: string };

export const newsletterInitialState: NewsletterState = { status: 'idle' };
