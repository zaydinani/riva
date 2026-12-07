import { afterEach, describe, expect, it, vi } from 'vitest';
import { getOwnerTerms } from '@/lib/data/owners';
import { ownerTermsSchema } from '@/lib/data/schemas';
import { minimumFillMs } from '@/lib/forms/newsletterRules';
import { requestValuation } from '@/lib/forms/valuation';
import { checkValuation, readSize } from '@/lib/forms/valuationRules';

function form(fields: Record<string, string>) {
  const data = new FormData();
  for (const [name, value] of Object.entries(fields)) data.append(name, value);
  return data;
}

const complete = {
  intent: 'rent',
  city: 'marrakech',
  type: 'riad',
  size: '240',
  bedrooms: '4',
  address: '  Derb Sidi   Bouloukat, Medina ',
  name: ' Leila ',
  phone: '+212 661 234 567',
  consent: 'on',
};

describe('valuation rules', () => {
  it('reads a complete request', () => {
    expect(checkValuation(form(complete))).toEqual({
      errors: {},
      request: {
        intent: 'rent',
        city: 'marrakech',
        type: 'riad',
        size: 240,
        bedrooms: 4,
        address: 'Derb Sidi Bouloukat, Medina',
        name: 'Leila',
        phone: '+212 661 234 567',
      },
    });
  });

  it('reports every missing answer, bedrooms being optional', () => {
    expect(checkValuation(form({})).errors).toEqual({
      intent: true,
      city: true,
      type: true,
      size: true,
      address: true,
      name: true,
      phone: true,
      consent: true,
    });
    const { request } = checkValuation(form({ ...complete, bedrooms: '' }));
    expect(request?.bedrooms).toBeUndefined();
    expect(checkValuation(form({ ...complete, bedrooms: '0' })).request?.bedrooms).toBe(0);
  });

  it('refuses unknown choices and sizes out of range', () => {
    expect(checkValuation(form({ ...complete, intent: 'buy', type: 'land' })).errors).toEqual({
      intent: true,
      type: true,
    });
    for (const size of ['9', '5001', '120.5', '120 m²', 'big']) {
      expect(checkValuation(form({ ...complete, size })).errors, size).toEqual({ size: true });
    }
  });

  it('reads whole square metres only', () => {
    expect(readSize('1 200')).toBe(1200);
    expect(readSize(' 85 ')).toBe(85);
    expect(readSize('85,5')).toBeNaN();
    expect(readSize('')).toBeNaN();
  });
});

describe('valuation action', () => {
  afterEach(() => vi.restoreAllMocks());
  const sent = { ...complete, startedAt: String(Date.now() - minimumFillMs - 1000) };

  it('thanks the owner and logs only the outline', async () => {
    const log = vi.spyOn(console, 'info').mockImplementation(() => {});
    expect(await requestValuation({ status: 'idle' }, form(sent))).toEqual({
      status: 'success',
      name: 'Leila',
    });
    expect(log).toHaveBeenCalledWith('owner.valuation', {
      intent: 'rent',
      city: 'marrakech',
      type: 'riad',
    });
    expect(JSON.stringify(log.mock.calls)).not.toMatch(/Leila|661|Derb/);
  });

  it('sends the errors back', async () => {
    expect(await requestValuation({ status: 'idle' }, form({ ...sent, phone: '12' }))).toEqual({
      status: 'invalid',
      errors: { phone: true },
    });
  });

  it('gives bots a quiet success', async () => {
    const log = vi.spyOn(console, 'info').mockImplementation(() => {});
    const quiet = { status: 'success', name: '' };
    expect(await requestValuation({ status: 'idle' }, form({ ...sent, website: 'x' }))).toEqual(
      quiet,
    );
    expect(
      await requestValuation({ status: 'idle' }, form({ ...sent, startedAt: String(Date.now()) })),
    ).toEqual(quiet);
    expect(log).not.toHaveBeenCalled();
  });
});

describe('owner terms', () => {
  it('loads the template terms', async () => {
    const terms = await getOwnerTerms();
    expect(terms.placeholder).toBe(true);
    expect(terms.fees.sell.percent).toBeGreaterThan(0);
  });

  it('refuses a fee above 100 %', () => {
    const terms = {
      placeholder: true,
      numbers: { homesSoldOrLet: 1, daysToSell: 1, ownersWhoReturn: 1, valuationHours: 1 },
    };
    expect(
      ownerTermsSchema.safeParse({
        ...terms,
        fees: { sell: { percent: 120 }, rent: { months: 1 }, stay: { percent: 20 } },
      }).success,
    ).toBe(false);
  });
});
