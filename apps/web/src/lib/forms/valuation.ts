'use server';

import { minimumFillMs } from './newsletterRules';
import { checkValuation, type ValuationErrors } from './valuationRules';

export type ValuationState =
  | { status: 'idle' }
  | { status: 'success'; name: string }
  | { status: 'invalid'; errors: ValuationErrors }
  | { status: 'failed' };

/**
 * Free valuation request from an owner (server action). Nothing is stored or sent yet: a valid
 * request is accepted and only its outline is logged (intent, city, type), never the owner's
 * name, phone or address. The API step will store it and notify the advisor. Bots get a fake
 * success.
 */
export async function requestValuation(
  _previous: ValuationState,
  form: FormData,
): Promise<ValuationState> {
  if (String(form.get('website') ?? '') !== '') return { status: 'success', name: '' };
  const { errors, request } = checkValuation(form);
  if (!request) return { status: 'invalid', errors };
  const startedAt = Number(form.get('startedAt'));
  if (Number.isFinite(startedAt) && startedAt > 0 && Date.now() - startedAt < minimumFillMs) {
    return { status: 'success', name: '' };
  }
  try {
    console.info('owner.valuation', {
      intent: request.intent,
      city: request.city,
      type: request.type,
    });
    return { status: 'success', name: request.name };
  } catch {
    return { status: 'failed' };
  }
}
