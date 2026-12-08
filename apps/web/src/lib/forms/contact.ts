'use server';

import { checkContact, type ContactErrors } from './contactRules';
import { minimumFillMs } from './newsletterRules';

export type ContactState =
  | { status: 'idle' }
  | { status: 'success'; name: string }
  | { status: 'invalid'; errors: ContactErrors }
  | { status: 'failed' };

/**
 * Message from the Contact page (server action). Nothing is stored or sent yet: a valid message
 * is accepted and only its outline is logged (topic, city, answer channel), never the person's
 * name, phone, email or words. The API step will store it and notify the advisor. Bots get a
 * fake success.
 */
export async function sendContactMessage(
  _previous: ContactState,
  form: FormData,
): Promise<ContactState> {
  if (String(form.get('website') ?? '') !== '') return { status: 'success', name: '' };
  const { errors, message } = checkContact(form);
  if (!message) return { status: 'invalid', errors };
  const startedAt = Number(form.get('startedAt'));
  if (Number.isFinite(startedAt) && startedAt > 0 && Date.now() - startedAt < minimumFillMs) {
    return { status: 'success', name: '' };
  }
  try {
    console.info('contact.message', {
      topic: message.topic,
      city: message.city ?? 'any',
      answer: message.answer,
    });
    return { status: 'success', name: message.name };
  } catch {
    return { status: 'failed' };
  }
}
