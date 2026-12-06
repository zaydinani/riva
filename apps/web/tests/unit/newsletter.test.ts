import { describe, expect, it } from 'vitest';
import { checkNewsletter, minimumFillMs } from '@/lib/forms/newsletterRules';

function form(fields: Record<string, string>) {
  const data = new FormData();
  for (const [name, value] of Object.entries(fields)) data.set(name, value);
  return data;
}

const now = 1_000_000;
const startedAt = String(now - minimumFillMs - 1);

describe('checkNewsletter', () => {
  it('accepts a valid email with consent, trimmed and lower-cased', () => {
    expect(
      checkNewsletter(form({ email: ' Name@Example.com ', consent: 'on', startedAt }), now),
    ).toEqual({ kind: 'ok', email: 'name@example.com' });
  });

  it('reports a bad email and missing consent with message keys', () => {
    expect(checkNewsletter(form({ email: 'nope', startedAt }), now)).toEqual({
      kind: 'invalid',
      email: 'nope',
      errors: { email: 'email', consent: 'consent' },
    });
  });

  it('treats a filled honeypot or a too-fast form as a bot', () => {
    const valid = { email: 'a@b.co', consent: 'on' };
    expect(checkNewsletter(form({ ...valid, website: 'x', startedAt }), now).kind).toBe('bot');
    expect(checkNewsletter(form({ ...valid, startedAt: String(now - 100) }), now).kind).toBe('bot');
  });

  it('skips the timing check when the start time is missing (no JavaScript)', () => {
    expect(checkNewsletter(form({ email: 'a@b.co', consent: 'on', startedAt: '' }), now).kind).toBe(
      'ok',
    );
  });
});
