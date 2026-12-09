import { isEmail } from './homeRequestRules';

/*
 * Rules of the data request form (Moroccan law 09-08 rights). Plain TypeScript (no zod): the
 * browser checks the form before sending and the server checks it again.
 */

export const dataRequestTypeValues = ['access', 'correct', 'delete', 'object'] as const;
export const detailsMaxLength = 1000;

export type DataRequestType = (typeof dataRequestTypeValues)[number];
export type DataRequestField = 'type' | 'name' | 'email' | 'details';

export type DataRequest = {
  type: DataRequestType;
  name: string;
  email: string;
  details?: string;
};

export type DataRequestErrors = Partial<Record<DataRequestField, true>>;

const text = (form: FormData, key: string) => String(form.get(key) ?? '').trim();

/** Checks the whole request; `request` is set only when nothing needs a look. */
export function checkDataRequest(form: FormData): {
  errors: DataRequestErrors;
  request?: DataRequest;
} {
  const errors: DataRequestErrors = {};
  const type = text(form, 'type');
  const name = text(form, 'name');
  const email = text(form, 'email').toLowerCase();
  const details = text(form, 'details');

  if (!(dataRequestTypeValues as readonly string[]).includes(type)) errors.type = true;
  if (name.length < 2 || name.length > 80) errors.name = true;
  if (!isEmail(email)) errors.email = true;
  if (details.length > detailsMaxLength) errors.details = true;

  if (Object.keys(errors).length > 0) return { errors };
  return {
    errors,
    request: { type: type as DataRequestType, name, email, details: details || undefined },
  };
}
