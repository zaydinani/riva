import { z } from 'zod';

/** Forms sent faster than this after the page loaded are treated as bots. */
export const minimumFillMs = 2000;

const newsletterSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email().max(254)),
  consent: z.literal('on'),
});

export type NewsletterCheck =
  | { kind: 'ok'; email: string }
  | { kind: 'bot' }
  | { kind: 'invalid'; errors: { email?: 'email'; consent?: 'consent' }; email: string };

/**
 * Pure checks for the newsletter form: honeypot (`website` must stay empty), email and consent,
 * then time on the page. Bots get a fake success so they don't retry.
 */
export function checkNewsletter(form: FormData, now = Date.now()): NewsletterCheck {
  const email = String(form.get('email') ?? '');
  const startedAt = Number(form.get('startedAt'));
  if (String(form.get('website') ?? '') !== '') return { kind: 'bot' };

  const result = newsletterSchema.safeParse({ email, consent: form.get('consent') ?? undefined });
  if (result.success) {
    // Checked last, so a person who presses the button straight away still sees the errors.
    const tooFast = Number.isFinite(startedAt) && startedAt > 0 && now - startedAt < minimumFillMs;
    return tooFast ? { kind: 'bot' } : { kind: 'ok', email: result.data.email };
  }

  const fields = new Set(result.error.issues.map((issue) => issue.path[0]));
  return {
    kind: 'invalid',
    email,
    errors: {
      ...(fields.has('email') && { email: 'email' }),
      ...(fields.has('consent') && { consent: 'consent' }),
    },
  };
}
