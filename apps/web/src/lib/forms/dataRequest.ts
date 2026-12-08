'use server';

import { checkDataRequest, type DataRequestErrors } from './dataRequestRules';
import { minimumFillMs } from './newsletterRules';

export type DataRequestState =
  | { status: 'idle' }
  | { status: 'success' }
  | { status: 'invalid'; errors: DataRequestErrors }
  | { status: 'failed' };

/**
 * Data request (server action). Nothing is stored or sent yet: a valid request is accepted and
 * only its type is logged, never the person's name, email or details. The API step will store it
 * and send the confirmation email. Bots get a fake success.
 */
export async function sendDataRequest(
  _previous: DataRequestState,
  form: FormData,
): Promise<DataRequestState> {
  if (String(form.get('website') ?? '') !== '') return { status: 'success' };
  const { errors, request } = checkDataRequest(form);
  if (!request) return { status: 'invalid', errors };
  const startedAt = Number(form.get('startedAt'));
  if (Number.isFinite(startedAt) && startedAt > 0 && Date.now() - startedAt < minimumFillMs) {
    return { status: 'success' };
  }
  try {
    console.info('privacy.dataRequest', { type: request.type });
    return { status: 'success' };
  } catch {
    return { status: 'failed' };
  }
}
