'use server';

import { minimumFillMs } from './newsletterRules';
import { checkHomeRequest, homeRequestSteps, type HomeRequestErrors } from './homeRequestRules';

export type HomeRequestState =
  | { status: 'idle' }
  | { status: 'success'; name: string }
  | { status: 'invalid'; errors: HomeRequestErrors }
  | { status: 'failed' };

/**
 * "Find me a home" (server action). No mailbox or CRM is connected yet: a valid request is
 * accepted and only its outline is logged (offer, cities, timing), never the visitor's details.
 * The API step will store it and notify the advisors. Bots get a fake success.
 */
export async function requestHome(
  _previous: HomeRequestState,
  form: FormData,
): Promise<HomeRequestState> {
  if (String(form.get('website') ?? '') !== '') return { status: 'success', name: '' };
  const { errors, request } = checkHomeRequest(form, homeRequestSteps);
  if (!request) return { status: 'invalid', errors };
  const startedAt = Number(form.get('startedAt'));
  if (Number.isFinite(startedAt) && startedAt > 0 && Date.now() - startedAt < minimumFillMs) {
    return { status: 'success', name: '' };
  }
  try {
    console.info('home.request', {
      mode: request.mode,
      cities: request.cities,
      timing: request.timing,
    });
    return { status: 'success', name: request.name };
  } catch {
    return { status: 'failed' };
  }
}
