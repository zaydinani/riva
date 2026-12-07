/*
 * What the property page's forms answer (viewing, stay request, details by email). Kept apart
 * from the rules (which use zod) so the browser bundle of the forms doesn't carry the library.
 */

/** Fields that can be refused; also the message keys under each form's `errors`. */
export type RequestField = 'name' | 'phone' | 'slot' | 'dates' | 'email';

/** What the visitor sent, given back so the fields keep their values. */
export type RequestValues = Partial<Record<'name' | 'phone' | 'email', string>>;

export type RequestState =
  | { status: 'idle' }
  | { status: 'success'; values: RequestValues }
  | { status: 'invalid'; errors: Partial<Record<RequestField, true>>; values: RequestValues }
  | { status: 'failed'; values: RequestValues };

export const requestInitialState: RequestState = { status: 'idle' };
