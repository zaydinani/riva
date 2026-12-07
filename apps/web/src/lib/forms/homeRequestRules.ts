import { cityValues, featureValues, modeValues, propertyTypeValues } from '@/lib/data/vocabulary';

/*
 * Rules of the "Find me a home" request. Plain TypeScript (no zod) because the browser runs them
 * to check each step before moving on, and the server runs them again on the whole request.
 */

export const homeRequestSteps = ['what', 'where', 'contact'] as const;
export type HomeRequestStep = (typeof homeRequestSteps)[number];

export const bedroomValues = ['1', '2', '3', '4', '5'] as const;
export const timingValues = ['now', '3-months', '6-months', 'flexible'] as const;
export const answerLanguageValues = ['en', 'fr', 'ar', 'es'] as const;
export const notesMaxLength = 1000;

export type HomeRequestField =
  | 'mode'
  | 'cities'
  | 'budget'
  | 'timing'
  | 'name'
  | 'phone'
  | 'email'
  | 'language'
  | 'notes'
  | 'consent';

/** The step that holds each field (the form opens it when the field needs a look). */
export const fieldStep: Record<HomeRequestField, HomeRequestStep> = {
  mode: 'what',
  cities: 'where',
  budget: 'where',
  timing: 'where',
  name: 'contact',
  phone: 'contact',
  email: 'contact',
  language: 'contact',
  notes: 'contact',
  consent: 'contact',
};

export type HomeRequest = {
  mode: (typeof modeValues)[number];
  types: (typeof propertyTypeValues)[number][];
  /** At least this many bedrooms; `undefined` = any. */
  bedrooms?: number;
  cities: (typeof cityValues)[number][];
  /** Whole dirhams (a month for rent, a night for stays); `undefined` = no limit. */
  minBudget?: number;
  maxBudget?: number;
  mustHaves: (typeof featureValues)[number][];
  timing: (typeof timingValues)[number];
  name: string;
  phone: string;
  email?: string;
  language: (typeof answerLanguageValues)[number];
  notes?: string;
  newListings: boolean;
};

export type HomeRequestErrors = Partial<Record<HomeRequestField, true>>;

const text = (form: FormData, key: string) => String(form.get(key) ?? '').trim();
const isOneOf = <T extends string>(values: readonly T[], value: string): value is T =>
  (values as readonly string[]).includes(value);
const pick = <T extends string>(form: FormData, key: string, values: readonly T[]): T[] =>
  [...new Set(form.getAll(key).map(String))].filter((value) => isOneOf(values, value));

/** 8 to 15 digits; spaces, dashes, dots, brackets and a leading + allowed. */
export function isPhone(value: string): boolean {
  if (!/^\+?[\d\s().-]+$/.test(value)) return false;
  const digits = value.replace(/\D/g, '').length;
  return digits >= 8 && digits <= 15;
}

export function isEmail(value: string): boolean {
  return value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

/** "1 650 000", "1,650,000" or "1650000" → 1650000; empty → undefined; anything else → NaN. */
export function readAmount(raw: string): number | undefined {
  const compact = raw.replace(/[\s,.  ]/g, '');
  if (compact === '') return undefined;
  return /^\d{1,10}$/.test(compact) ? Number(compact) : Number.NaN;
}

/** Errors of the fields that belong to `steps` (all of them by default). */
export function checkHomeRequest(
  form: FormData,
  steps: readonly HomeRequestStep[] = homeRequestSteps,
): { errors: HomeRequestErrors; request?: HomeRequest } {
  const errors: HomeRequestErrors = {};
  const mode = text(form, 'mode');
  if (!isOneOf(modeValues, mode)) errors.mode = true;

  const cities = pick(form, 'cities', cityValues);
  if (cities.length === 0) errors.cities = true;
  const minBudget = readAmount(text(form, 'minBudget'));
  const maxBudget = readAmount(text(form, 'maxBudget'));
  if (
    Number.isNaN(minBudget) ||
    Number.isNaN(maxBudget) ||
    (minBudget !== undefined && maxBudget !== undefined && minBudget > maxBudget)
  ) {
    errors.budget = true;
  }
  const timing = text(form, 'timing');
  if (!isOneOf(timingValues, timing)) errors.timing = true;

  const name = text(form, 'name');
  if (name.length < 2 || name.length > 80) errors.name = true;
  const phone = text(form, 'phone');
  if (!isPhone(phone)) errors.phone = true;
  const email = text(form, 'email').toLowerCase();
  if (email && !isEmail(email)) errors.email = true;
  const language = text(form, 'language');
  if (!isOneOf(answerLanguageValues, language)) errors.language = true;
  const notes = text(form, 'notes');
  if (notes.length > notesMaxLength) errors.notes = true;
  if (form.get('consent') !== 'on') errors.consent = true;

  const kept = Object.fromEntries(
    Object.entries(errors).filter(([field]) =>
      steps.includes(fieldStep[field as HomeRequestField]),
    ),
  ) as HomeRequestErrors;
  if (Object.keys(kept).length || steps.length < homeRequestSteps.length) return { errors: kept };

  const bedrooms = text(form, 'bedrooms');
  return {
    errors: {},
    request: {
      mode: mode as HomeRequest['mode'],
      types: pick(form, 'types', propertyTypeValues),
      bedrooms: isOneOf(bedroomValues, bedrooms) ? Number(bedrooms) : undefined,
      cities,
      minBudget,
      maxBudget,
      mustHaves: pick(form, 'mustHaves', featureValues),
      timing: timing as HomeRequest['timing'],
      name,
      phone,
      email: email || undefined,
      language: language as HomeRequest['language'],
      notes: notes || undefined,
      newListings: form.get('newListings') === 'on',
    },
  };
}
