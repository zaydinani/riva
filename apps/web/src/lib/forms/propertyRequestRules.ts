import { z } from 'zod';
import { stayProblem, type StayRules } from '@/lib/booking/stayDates';
import { isViewingDay, isViewingTime } from '@/lib/booking/viewingSlots';
import { minimumFillMs } from './newsletterRules';
import type { RequestField, RequestValues } from './propertyRequestState';

/*
 * Pure checks for the property page's forms. Each starts with the honeypot (`website` must stay
 * empty) and ends with the time on the page, so a person who sends at once still sees the errors.
 * Bots get a fake success so they don't retry.
 */

const nameSchema = z.string().trim().min(2).max(80);
/** A number reachable on WhatsApp: 8 to 15 digits, spaces, dashes, dots, brackets and a leading +. */
const phoneSchema = z
  .string()
  .trim()
  .regex(/^\+?[\d\s().-]+$/)
  .refine((value) => {
    const digits = value.replace(/\D/g, '').length;
    return digits >= 8 && digits <= 15;
  });
const emailSchema = z.string().trim().toLowerCase().pipe(z.email().max(254));
const isoDate = z.iso.date();

export type RequestCheck<T> =
  | { kind: 'ok'; data: T }
  | { kind: 'bot' }
  | { kind: 'invalid'; errors: Partial<Record<RequestField, true>>; values: RequestValues };

const text = (form: FormData, key: string) => String(form.get(key) ?? '');

function isBot(form: FormData): boolean {
  return text(form, 'website') !== '';
}

function tooFast(form: FormData, now: number): boolean {
  const startedAt = Number(form.get('startedAt'));
  return Number.isFinite(startedAt) && startedAt > 0 && now - startedAt < minimumFillMs;
}

function finish<T>(
  form: FormData,
  now: number,
  errors: Partial<Record<RequestField, true>>,
  values: RequestValues,
  data: T,
): RequestCheck<T> {
  if (Object.keys(errors).length) return { kind: 'invalid', errors, values };
  return tooFast(form, now) ? { kind: 'bot' } : { kind: 'ok', data };
}

function contact(form: FormData) {
  const values = { name: text(form, 'name'), phone: text(form, 'phone') };
  const name = nameSchema.safeParse(values.name);
  const phone = phoneSchema.safeParse(values.phone);
  return {
    values,
    errors: {
      ...(!name.success && { name: true }),
      ...(!phone.success && { phone: true }),
    } as Partial<Record<RequestField, true>>,
    name: name.data ?? '',
    phone: phone.data ?? '',
  };
}

export type ViewingRequest = {
  listingId: string;
  day: string;
  time: string;
  name: string;
  phone: string;
};

/** A viewing: a day in the next two weeks (not Sunday), one of the times, name and phone. */
export function checkViewing(
  form: FormData,
  today: string,
  now = Date.now(),
): RequestCheck<ViewingRequest> {
  if (isBot(form)) return { kind: 'bot' };
  const { values, errors, name, phone } = contact(form);
  const day = text(form, 'day');
  const time = text(form, 'time');
  if (!isoDate.safeParse(day).success || !isViewingDay(day, today) || !isViewingTime(time)) {
    errors.slot = true;
  }
  return finish(form, now, errors, values, {
    listingId: text(form, 'listingId'),
    day,
    time,
    name,
    phone,
  });
}

export type StayRequest = {
  listingId: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  name: string;
  phone: string;
};

/** A stay: free dates long enough for the home, guests within its limit, name and phone. */
export function checkStayRequest(
  form: FormData,
  rules: StayRules & { maxGuests: number },
  now = Date.now(),
): RequestCheck<StayRequest> {
  if (isBot(form)) return { kind: 'bot' };
  const { values, errors, name, phone } = contact(form);
  const checkIn = text(form, 'checkIn');
  const checkOut = text(form, 'checkOut');
  const guests = Number(text(form, 'guests'));
  const datesValid =
    isoDate.safeParse(checkIn).success &&
    isoDate.safeParse(checkOut).success &&
    !stayProblem(checkIn, checkOut, rules);
  const guestsValid = Number.isInteger(guests) && guests >= 1 && guests <= rules.maxGuests;
  if (!datesValid || !guestsValid) errors.dates = true;
  return finish(form, now, errors, values, {
    listingId: text(form, 'listingId'),
    checkIn,
    checkOut,
    guests,
    name,
    phone,
  });
}

/** The details by email: one valid address. */
export function checkBrochure(
  form: FormData,
  now = Date.now(),
): RequestCheck<{ listingId: string; email: string }> {
  if (isBot(form)) return { kind: 'bot' };
  const values = { email: text(form, 'email') };
  const email = emailSchema.safeParse(values.email);
  return finish(form, now, email.success ? {} : { email: true }, values, {
    listingId: text(form, 'listingId'),
    email: email.data ?? '',
  });
}
