import { afterEach, describe, expect, it, vi } from 'vitest';
import { sendDataRequest } from '@/lib/forms/dataRequest';
import { checkDataRequest, detailsMaxLength } from '@/lib/forms/dataRequestRules';
import { minimumFillMs } from '@/lib/forms/newsletterRules';

function form(fields: Record<string, string>) {
  const data = new FormData();
  for (const [name, value] of Object.entries(fields)) data.append(name, value);
  return data;
}

const complete = {
  type: 'correct',
  name: ' Omar Benali ',
  email: ' Omar@Mail.MA ',
  details: '  My phone number changed.  ',
};

describe('data request rules', () => {
  it('reads a complete request, trimmed and with the email lower-cased', () => {
    expect(checkDataRequest(form(complete))).toEqual({
      errors: {},
      request: {
        type: 'correct',
        name: 'Omar Benali',
        email: 'omar@mail.ma',
        details: 'My phone number changed.',
      },
    });
  });

  it('reports every missing answer, details being optional', () => {
    expect(checkDataRequest(form({})).errors).toEqual({ type: true, name: true, email: true });
    expect(checkDataRequest(form({ ...complete, details: '  ' })).request?.details).toBeUndefined();
  });

  it('refuses unknown types, bad emails and details that are too long', () => {
    expect(
      checkDataRequest(
        form({
          ...complete,
          type: 'sell',
          email: 'omar@mail',
          details: 'x'.repeat(detailsMaxLength + 1),
        }),
      ).errors,
    ).toEqual({ type: true, email: true, details: true });
    expect(
      checkDataRequest(form({ ...complete, details: 'x'.repeat(detailsMaxLength) })).errors,
    ).toEqual({});
  });
});

describe('sendDataRequest', () => {
  afterEach(() => vi.restoreAllMocks());
  const idle = { status: 'idle' } as const;

  it('accepts a valid request and logs only its type', async () => {
    const info = vi.spyOn(console, 'info').mockImplementation(() => {});
    await expect(sendDataRequest(idle, form(complete))).resolves.toEqual({ status: 'success' });
    expect(info).toHaveBeenCalledWith('privacy.dataRequest', { type: 'correct' });
    expect(JSON.stringify(info.mock.calls)).not.toMatch(/Omar|mail\.ma|phone/);
  });

  it('returns the errors of an invalid request', async () => {
    await expect(sendDataRequest(idle, form({ ...complete, name: '' }))).resolves.toEqual({
      status: 'invalid',
      errors: { name: true },
    });
  });

  it('gives bots a quiet success without logging', async () => {
    const info = vi.spyOn(console, 'info').mockImplementation(() => {});
    await expect(sendDataRequest(idle, form({ ...complete, website: 'x' }))).resolves.toEqual({
      status: 'success',
    });
    await expect(
      sendDataRequest(
        idle,
        form({ ...complete, startedAt: String(Date.now() - minimumFillMs + 500) }),
      ),
    ).resolves.toEqual({ status: 'success' });
    expect(info).not.toHaveBeenCalled();
  });
});
