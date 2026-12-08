import { cityValues } from '@/lib/data/vocabulary';
import { isEmail, isPhone } from './homeRequestRules';

/*
 * Rules of the Contact page's message form. Plain TypeScript (no zod): the browser checks the
 * form before sending and the server checks it again.
 */

export const contactTopicValues = ['buy', 'rent', 'stay', 'sell', 'other'] as const;
export const contactAnswerValues = ['whatsapp', 'call', 'email'] as const;
export const messageLimits = { min: 10, max: 2000 } as const;

export type ContactTopic = (typeof contactTopicValues)[number];
export type ContactAnswer = (typeof contactAnswerValues)[number];

export type ContactField = 'topic' | 'name' | 'phone' | 'email' | 'message' | 'answer' | 'consent';

/** In the order they appear, so the form can focus the first one that needs a look. */
export const contactFields: readonly ContactField[] = [
  'topic',
  'name',
  'phone',
  'email',
  'message',
  'answer',
  'consent',
];

export type ContactMessage = {
  topic: ContactTopic;
  /** `undefined` = not sure yet. */
  city?: (typeof cityValues)[number];
  name: string;
  phone: string;
  email?: string;
  message: string;
  answer: ContactAnswer;
};

/** `needed`: an answer by email was asked for without an email address. */
export type ContactErrors = Partial<Record<ContactField, true | 'needed'>>;

const text = (form: FormData, key: string) => String(form.get(key) ?? '').trim();
const isOneOf = <T extends string>(values: readonly T[], value: string): value is T =>
  (values as readonly string[]).includes(value);

/** Checks the whole message; `message` is set only when nothing needs a look. */
export function checkContact(form: FormData): { errors: ContactErrors; message?: ContactMessage } {
  const errors: ContactErrors = {};
  const topic = text(form, 'topic');
  const city = text(form, 'city');
  const name = text(form, 'name');
  const phone = text(form, 'phone');
  const email = text(form, 'email').toLowerCase();
  const message = text(form, 'message');
  const answer = text(form, 'answer');

  if (!isOneOf(contactTopicValues, topic)) errors.topic = true;
  if (name.length < 2 || name.length > 80) errors.name = true;
  if (!isPhone(phone)) errors.phone = true;
  if (email && !isEmail(email)) errors.email = true;
  else if (!email && answer === 'email') errors.email = 'needed';
  if (message.length < messageLimits.min || message.length > messageLimits.max) {
    errors.message = true;
  }
  if (!isOneOf(contactAnswerValues, answer)) errors.answer = true;
  if (form.get('consent') !== 'on') errors.consent = true;

  if (Object.keys(errors).length > 0) return { errors };
  return {
    errors,
    message: {
      topic: topic as ContactTopic,
      city: isOneOf(cityValues, city) ? city : undefined,
      name,
      phone,
      email: email || undefined,
      message,
      answer: answer as ContactAnswer,
    },
  };
}
