import { afterEach, describe, expect, it, vi } from 'vitest';
import { sendContactMessage } from '@/lib/forms/contact';
import { checkContact, messageLimits } from '@/lib/forms/contactRules';
import { minimumFillMs } from '@/lib/forms/newsletterRules';

function form(fields: Record<string, string>) {
  const data = new FormData();
  for (const [name, value] of Object.entries(fields)) data.append(name, value);
  return data;
}

const complete = {
  topic: 'stay',
  city: 'tangier',
  name: '  Leila ',
  phone: '+212 661 234 567',
  email: ' Leila@Mail.MA ',
  message: '  Is the Kasbah flat free in May?  ',
  answer: 'whatsapp',
  consent: 'on',
};

describe('contact rules', () => {
  it('reads a complete message, trimmed and with the email lower-cased', () => {
    expect(checkContact(form(complete))).toEqual({
      errors: {},
      message: {
        topic: 'stay',
        city: 'tangier',
        name: 'Leila',
        phone: '+212 661 234 567',
        email: 'leila@mail.ma',
        message: 'Is the Kasbah flat free in May?',
        answer: 'whatsapp',
      },
    });
  });

  it('reports every missing answer, city and email being optional', () => {
    expect(checkContact(form({})).errors).toEqual({
      topic: true,
      name: true,
      phone: true,
      message: true,
      answer: true,
      consent: true,
    });
    const { message } = checkContact(form({ ...complete, city: '', email: '' }));
    expect(message?.city).toBeUndefined();
    expect(message?.email).toBeUndefined();
  });

  it('asks for an email when the answer should come by email', () => {
    expect(checkContact(form({ ...complete, email: '', answer: 'email' })).errors).toEqual({
      email: 'needed',
    });
    expect(checkContact(form({ ...complete, email: 'nope', answer: 'email' })).errors).toEqual({
      email: true,
    });
  });

  it('refuses unknown choices, bad phones and messages out of range', () => {
    expect(
      checkContact(form({ ...complete, topic: 'rob', answer: 'fax', phone: '12-34' })).errors,
    ).toEqual({ topic: true, answer: true, phone: true });
    expect(checkContact(form({ ...complete, city: 'rabat' })).message?.city).toBeUndefined();
    const short = 'x'.repeat(messageLimits.min - 1);
    const long = 'x'.repeat(messageLimits.max + 1);
    expect(checkContact(form({ ...complete, message: short })).errors).toEqual({ message: true });
    expect(checkContact(form({ ...complete, message: long })).errors).toEqual({ message: true });
    expect(checkContact(form({ ...complete, name: 'L' })).errors).toEqual({ name: true });
  });
});

describe('sendContactMessage', () => {
  afterEach(() => vi.restoreAllMocks());
  const idle = { status: 'idle' } as const;

  it('accepts a valid message and logs only its outline', async () => {
    const info = vi.spyOn(console, 'info').mockImplementation(() => {});
    await expect(sendContactMessage(idle, form(complete))).resolves.toEqual({
      status: 'success',
      name: 'Leila',
    });
    expect(info).toHaveBeenCalledWith('contact.message', {
      topic: 'stay',
      city: 'tangier',
      answer: 'whatsapp',
    });
    expect(JSON.stringify(info.mock.calls)).not.toMatch(/Leila|661|Kasbah/);
  });

  it('returns the errors of an invalid message', async () => {
    const result = await sendContactMessage(idle, form({ ...complete, consent: '' }));
    expect(result).toEqual({ status: 'invalid', errors: { consent: true } });
  });

  it('gives bots a quiet success without logging', async () => {
    const info = vi.spyOn(console, 'info').mockImplementation(() => {});
    const trap = await sendContactMessage(idle, form({ ...complete, website: 'spam' }));
    const fast = await sendContactMessage(
      idle,
      form({ ...complete, startedAt: String(Date.now() - minimumFillMs + 500) }),
    );
    expect(trap).toEqual({ status: 'success', name: '' });
    expect(fast).toEqual({ status: 'success', name: '' });
    expect(info).not.toHaveBeenCalled();
  });
});
