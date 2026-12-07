import { beforeEach, describe, expect, it, vi } from 'vitest';
import { minimumFillMs } from '@/lib/forms/newsletterRules';
import { checkBrochure, checkStayRequest, checkViewing } from '@/lib/forms/propertyRequestRules';
import { requestBrochure, requestStay, requestViewing } from '@/lib/forms/propertyRequests';
import { requestInitialState } from '@/lib/forms/propertyRequestState';
import { addDays } from '@/lib/booking/stayDates';
import { viewingDays } from '@/lib/booking/viewingSlots';
import { todayInShop } from '@/lib/format';

function form(fields: Record<string, string>) {
  const data = new FormData();
  for (const [name, value] of Object.entries(fields)) data.set(name, value);
  return data;
}

const now = 1_000_000;
const startedAt = String(now - minimumFillMs - 1);
const contact = { name: ' Amina ', phone: '+212 6 12 34 56 78', startedAt };

describe('viewing request rules', () => {
  const today = '2026-12-06';

  it('accepts a day, a time, a name and a phone', () => {
    const check = checkViewing(
      form({ ...contact, listingId: 'l-0142', day: '2026-12-07', time: '10:00' }),
      today,
      now,
    );
    expect(check).toEqual({
      kind: 'ok',
      data: {
        listingId: 'l-0142',
        day: '2026-12-07',
        time: '10:00',
        name: 'Amina',
        phone: '+212 6 12 34 56 78',
      },
    });
  });

  it('refuses a Sunday, an unknown time, a short name and a bad phone', () => {
    const check = checkViewing(
      form({ name: 'A', phone: '12', day: '2026-12-13', time: '09:00', startedAt }),
      today,
      now,
    );
    expect(check).toEqual({
      kind: 'invalid',
      errors: { name: true, phone: true, slot: true },
      values: { name: 'A', phone: '12' },
    });
  });

  it('treats a filled honeypot or a too-fast form as a bot', () => {
    const valid = { ...contact, day: '2026-12-07', time: '10:00' };
    expect(checkViewing(form({ ...valid, website: 'x' }), today, now).kind).toBe('bot');
    expect(checkViewing(form({ ...valid, startedAt: String(now - 10) }), today, now).kind).toBe(
      'bot',
    );
  });
});

describe('stay request rules', () => {
  const rules = {
    minNights: 2,
    bookedNights: ['2026-12-19'],
    today: '2026-12-06',
    maxGuests: 4,
  };
  const stay = { ...contact, checkIn: '2026-12-12', checkOut: '2026-12-15', guests: '2' };

  it('accepts free dates, guests within the limit and contact details', () => {
    expect(checkStayRequest(form(stay), rules, now).kind).toBe('ok');
  });

  it('refuses booked nights, too many guests or missing dates as one dates error', () => {
    for (const change of [
      { checkOut: '2026-12-21' },
      { guests: '5' },
      { checkIn: '', checkOut: '' },
    ]) {
      const check = checkStayRequest(form({ ...stay, ...change }), rules, now);
      expect(check).toMatchObject({ kind: 'invalid', errors: { dates: true } });
    }
  });
});

describe('brochure request rules', () => {
  it('needs one valid email', () => {
    expect(checkBrochure(form({ email: ' A@B.co ', startedAt }), now)).toEqual({
      kind: 'ok',
      data: { listingId: '', email: 'a@b.co' },
    });
    expect(checkBrochure(form({ email: 'nope', startedAt }), now)).toMatchObject({
      kind: 'invalid',
      errors: { email: true },
    });
  });
});

describe('property request actions', () => {
  beforeEach(() => {
    vi.spyOn(console, 'info').mockImplementation(() => {});
  });
  const old = { ...contact, startedAt: '1' };

  it('accepts a viewing and logs no personal details', async () => {
    const day = viewingDays(todayInShop())[0]!;
    const state = await requestViewing(
      requestInitialState,
      form({ ...old, listingId: 'l-0142', day, time: '12:00' }),
    );
    expect(state).toEqual({ status: 'success', values: { name: 'Amina' } });
    const logged = JSON.stringify(vi.mocked(console.info).mock.calls);
    expect(logged).not.toContain('Amina');
    expect(logged).not.toContain('612');
  });

  it('refuses a viewing for a short stay or an unknown home', async () => {
    const day = viewingDays(todayInShop())[0]!;
    for (const listingId of ['l-0433', 'nope']) {
      const state = await requestViewing(
        requestInitialState,
        form({ ...old, listingId, day, time: '12:00' }),
      );
      expect(state.status).toBe('failed');
    }
  });

  it('checks a stay against the home’s own booked nights and minimum', async () => {
    // l-0433: two nights minimum, up to 10 guests.
    const checkIn = addDays(todayInShop(), 60);
    const fields = { ...old, listingId: 'l-0433', checkIn, guests: '4' };
    expect(
      (await requestStay(requestInitialState, form({ ...fields, checkOut: addDays(checkIn, 1) })))
        .status,
    ).toBe('invalid');
    expect(
      (await requestStay(requestInitialState, form({ ...fields, checkOut: addDays(checkIn, 3) })))
        .status,
    ).toBe('success');
    expect(
      (await requestStay(requestInitialState, form({ ...fields, listingId: 'l-0142' }))).status,
    ).toBe('failed');
  });

  it('sends the details to a valid email', async () => {
    const state = await requestBrochure(
      requestInitialState,
      form({ email: 'a@b.co', listingId: 'l-0142', startedAt: '1' }),
    );
    expect(state).toEqual({ status: 'success', values: { email: 'a@b.co' } });
  });
});
