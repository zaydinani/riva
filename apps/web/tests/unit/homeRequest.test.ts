import { afterEach, describe, expect, it, vi } from 'vitest';
import { requestHome } from '@/lib/forms/homeRequest';
import { checkHomeRequest, isPhone, readAmount } from '@/lib/forms/homeRequestRules';
import { minimumFillMs } from '@/lib/forms/newsletterRules';

function form(fields: Record<string, string | string[]>) {
  const data = new FormData();
  for (const [name, value] of Object.entries(fields)) {
    for (const item of Array.isArray(value) ? value : [value]) data.append(name, item);
  }
  return data;
}

const complete = {
  mode: 'buy',
  types: ['villa', 'riad', 'villa', 'castle'],
  bedrooms: '3',
  cities: ['tangier', 'marrakech'],
  minBudget: '1 500 000',
  maxBudget: '3,000,000',
  mustHaves: ['pool'],
  timing: 'now',
  name: ' Amina ',
  phone: '+212 6 12 34 56 78',
  email: ' Amina@Example.MA ',
  language: 'fr',
  notes: '',
  consent: 'on',
};

describe('find me a home rules', () => {
  it('reads a complete request, dropping unknown and repeated choices', () => {
    expect(checkHomeRequest(form(complete))).toEqual({
      errors: {},
      request: {
        mode: 'buy',
        types: ['villa', 'riad'],
        bedrooms: 3,
        cities: ['tangier', 'marrakech'],
        minBudget: 1_500_000,
        maxBudget: 3_000_000,
        mustHaves: ['pool'],
        timing: 'now',
        name: 'Amina',
        phone: '+212 6 12 34 56 78',
        email: 'amina@example.ma',
        language: 'fr',
        notes: undefined,
        newListings: false,
      },
    });
  });

  it('only reports the fields of the steps asked for', () => {
    const empty = form({});
    expect(checkHomeRequest(empty, ['what']).errors).toEqual({ mode: true });
    expect(checkHomeRequest(empty, ['where']).errors).toEqual({ cities: true, timing: true });
    expect(checkHomeRequest(empty, ['contact']).errors).toEqual({
      name: true,
      phone: true,
      language: true,
      consent: true,
    });
    // A step on its own never returns the request.
    expect(checkHomeRequest(form(complete), ['what'])).toEqual({ errors: {} });
  });

  it('refuses a budget in the wrong order or with letters, and a bad email', () => {
    expect(
      checkHomeRequest(form({ ...complete, minBudget: '3000000', maxBudget: '1000000' })).errors,
    ).toEqual({ budget: true });
    expect(checkHomeRequest(form({ ...complete, maxBudget: '3M' })).errors).toEqual({
      budget: true,
    });
    expect(checkHomeRequest(form({ ...complete, email: 'amina@' })).errors).toEqual({
      email: true,
    });
  });

  it('keeps the budget open when a field is empty and the email optional', () => {
    const { request } = checkHomeRequest(
      form({ ...complete, minBudget: '', maxBudget: '', email: '', newListings: 'on' }),
    );
    expect(request).toMatchObject({
      minBudget: undefined,
      maxBudget: undefined,
      email: undefined,
      newListings: true,
    });
  });

  it('reads amounts and phone numbers as people type them', () => {
    expect(readAmount('1 650 000')).toBe(1_650_000);
    expect(readAmount('1,650,000')).toBe(1_650_000);
    expect(readAmount('')).toBeUndefined();
    expect(readAmount('-5')).toBeNaN();
    expect(isPhone('06 12 34 56 78')).toBe(true);
    expect(isPhone('12345')).toBe(false);
    expect(isPhone('call me')).toBe(false);
  });
});

describe('find me a home action', () => {
  afterEach(() => vi.restoreAllMocks());
  const sent = { ...complete, startedAt: String(Date.now() - minimumFillMs - 1000) };

  it('thanks the visitor and logs only the outline of the request', async () => {
    const log = vi.spyOn(console, 'info').mockImplementation(() => {});
    const state = await requestHome({ status: 'idle' }, form(sent));
    expect(state).toEqual({ status: 'success', name: 'Amina' });
    expect(log).toHaveBeenCalledWith('home.request', {
      mode: 'buy',
      cities: ['tangier', 'marrakech'],
      timing: 'now',
    });
    expect(JSON.stringify(log.mock.calls)).not.toMatch(/Amina|612|example/);
  });

  it('sends the errors back', async () => {
    const state = await requestHome({ status: 'idle' }, form({ ...sent, consent: '' }));
    expect(state).toEqual({ status: 'invalid', errors: { consent: true } });
  });

  it('gives bots a quiet success: honeypot filled or sent too fast', async () => {
    const log = vi.spyOn(console, 'info').mockImplementation(() => {});
    expect(await requestHome({ status: 'idle' }, form({ ...sent, website: 'x' }))).toEqual({
      status: 'success',
      name: '',
    });
    expect(
      await requestHome({ status: 'idle' }, form({ ...sent, startedAt: String(Date.now()) })),
    ).toEqual({ status: 'success', name: '' });
    expect(log).not.toHaveBeenCalled();
  });
});
