'use server';

import { getListingPageById } from '@/lib/data/listings';
import { todayInShop } from '@/lib/format/date';
import { checkBrochure, checkStayRequest, checkViewing } from './propertyRequestRules';
import type { RequestState } from './propertyRequestState';

/*
 * The property page's requests (server actions). No booking system or mailbox is connected yet:
 * a valid request is accepted and only the event is logged, never the visitor's details. The API
 * step will store them and notify the advisor.
 */

/** Book a viewing of a home for sale or to rent. */
export async function requestViewing(
  _previous: RequestState,
  form: FormData,
): Promise<RequestState> {
  const check = checkViewing(form, todayInShop());
  if (check.kind === 'bot') return { status: 'success', values: {} };
  if (check.kind === 'invalid') return { status: 'invalid', ...check };
  const page = await getListingPageById(check.data.listingId);
  if (!page || page.listing.mode === 'stay') return { status: 'failed', values: {} };
  console.info('viewing.request', {
    listing: page.listing.ref,
    day: check.data.day,
    time: check.data.time,
  });
  return { status: 'success', values: { name: check.data.name } };
}

/** Ask to book a short stay; the advisor confirms the dates, then sends the payment details. */
export async function requestStay(_previous: RequestState, form: FormData): Promise<RequestState> {
  const page = await getListingPageById(String(form.get('listingId') ?? ''));
  const stay = page?.details.stay;
  if (!page || !stay) return { status: 'failed', values: {} };
  const check = checkStayRequest(form, {
    minNights: stay.minNights,
    bookedNights: stay.bookedNights,
    today: todayInShop(),
    maxGuests: page.listing.guests ?? 1,
  });
  if (check.kind === 'bot') return { status: 'success', values: {} };
  if (check.kind === 'invalid') return { status: 'invalid', ...check };
  console.info('stay.request', {
    listing: page.listing.ref,
    checkIn: check.data.checkIn,
    checkOut: check.data.checkOut,
    guests: check.data.guests,
  });
  return { status: 'success', values: { name: check.data.name } };
}

/** Send the price, fees and plans by email. */
export async function requestBrochure(
  _previous: RequestState,
  form: FormData,
): Promise<RequestState> {
  const check = checkBrochure(form);
  if (check.kind === 'bot') return { status: 'success', values: {} };
  if (check.kind === 'invalid') return { status: 'invalid', ...check };
  const page = await getListingPageById(check.data.listingId);
  if (!page) return { status: 'failed', values: {} };
  console.info('brochure.request', { listing: page.listing.ref });
  return { status: 'success', values: { email: check.data.email } };
}
