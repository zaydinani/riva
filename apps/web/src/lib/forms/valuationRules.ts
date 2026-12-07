import { cityValues, propertyTypeValues } from '@/lib/data/vocabulary';
import { ownerIntentValues, type OwnerIntent } from '@/lib/owners/ownerIntent';
import { isPhone } from './homeRequestRules';

/*
 * Rules of the owner's free valuation request. Plain TypeScript (no zod): the browser checks the
 * form before sending and the server checks it again.
 */

/** "0" = studio, "5" = five or more. */
export const valuationBedroomValues = ['0', '1', '2', '3', '4', '5'] as const;
export const sizeLimits = { min: 10, max: 5000 } as const;
export const addressMaxLength = 160;

export type ValuationField =
  'intent' | 'city' | 'type' | 'size' | 'address' | 'name' | 'phone' | 'consent';

/** In the order they appear, so the form can focus the first one that needs a look. */
export const valuationFields: readonly ValuationField[] = [
  'intent',
  'city',
  'type',
  'size',
  'address',
  'name',
  'phone',
  'consent',
];

export type ValuationRequest = {
  intent: OwnerIntent;
  city: (typeof cityValues)[number];
  type: (typeof propertyTypeValues)[number];
  /** Living area in whole m². */
  size: number;
  /** `undefined` = not given; 0 = studio; 5 = five or more. */
  bedrooms?: number;
  address: string;
  name: string;
  phone: string;
};

export type ValuationErrors = Partial<Record<ValuationField, true>>;

const text = (form: FormData, key: string) => String(form.get(key) ?? '').trim();
const isOneOf = <T extends string>(values: readonly T[], value: string): value is T =>
  (values as readonly string[]).includes(value);

/** Whole square metres only: "120" → 120. "120.5" or "120 m²" → NaN (no silent guessing). */
export function readSize(raw: string): number {
  const compact = raw.replace(/\s/g, ''); // \s also covers no-break spaces
  return /^\d{1,5}$/.test(compact) ? Number(compact) : Number.NaN;
}

/** Checks the whole request; `request` is set only when nothing needs a look. */
export function checkValuation(form: FormData): {
  errors: ValuationErrors;
  request?: ValuationRequest;
} {
  const errors: ValuationErrors = {};
  const intent = text(form, 'intent');
  const city = text(form, 'city');
  const type = text(form, 'type');
  const size = readSize(text(form, 'size'));
  const bedrooms = text(form, 'bedrooms');
  const address = text(form, 'address').replace(/\s+/g, ' ');
  const name = text(form, 'name');
  const phone = text(form, 'phone');

  if (!isOneOf(ownerIntentValues, intent)) errors.intent = true;
  if (!isOneOf(cityValues, city)) errors.city = true;
  if (!isOneOf(propertyTypeValues, type)) errors.type = true;
  if (!(size >= sizeLimits.min && size <= sizeLimits.max)) errors.size = true;
  if (address.length < 3 || address.length > addressMaxLength) errors.address = true;
  if (name.length < 2 || name.length > 80) errors.name = true;
  if (!isPhone(phone)) errors.phone = true;
  if (form.get('consent') !== 'on') errors.consent = true;

  if (Object.keys(errors).length > 0) return { errors };
  return {
    errors,
    request: {
      intent: intent as OwnerIntent,
      city: city as ValuationRequest['city'],
      type: type as ValuationRequest['type'],
      size,
      bedrooms: isOneOf(valuationBedroomValues, bedrooms) ? Number(bedrooms) : undefined,
      address,
      name,
      phone,
    },
  };
}
