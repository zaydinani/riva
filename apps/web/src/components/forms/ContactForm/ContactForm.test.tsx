import { act, fireEvent, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { ContactForm } from './ContactForm';

vi.mock('next/navigation', async (importOriginal) => ({
  ...(await importOriginal<Record<string, unknown>>()),
  usePathname: () => '/en/contact',
}));

const whatsappHref = 'https://wa.me/212600000000?text=Hi';
const type = (name: string | RegExp, value: string) =>
  fireEvent.change(screen.getByRole('textbox', { name }), { target: { value } });
const send = () => fireEvent.click(screen.getByRole('button', { name: 'Send the message' }));

describe('ContactForm', () => {
  it('lists what needs a look and focuses the first answer', async () => {
    renderWithIntl(<ContactForm whatsappHref={whatsappHref} />);
    send();
    expect(screen.getByText('Some answers need a look before we can send.')).toBeInTheDocument();
    expect(screen.getByText('Choose what it is about.')).toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: 'Your name' })).toHaveAttribute(
      'aria-invalid',
      'true',
    );
    expect(
      screen.getByText('Tick the box so we can use your details to answer.'),
    ).toBeInTheDocument();
    await act(() => new Promise(requestAnimationFrame));
    expect(screen.getByRole('radio', { name: 'Buying' })).toHaveFocus();
  });

  it('clears an error once answered and asks for an email for an email answer', () => {
    renderWithIntl(<ContactForm whatsappHref={whatsappHref} />);
    send();
    fireEvent.click(screen.getByRole('radio', { name: 'Renting' }));
    expect(screen.queryByText('Choose what it is about.')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('radio', { name: 'Email' }));
    send();
    expect(screen.getByText('Add your email, so we can answer by email.')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('radio', { name: 'A call' }));
    expect(
      screen.queryByText('Add your email, so we can answer by email.'),
    ).not.toBeInTheDocument();
  });

  it('sends a complete message and thanks the person by name', async () => {
    vi.spyOn(console, 'info').mockImplementation(() => {});
    renderWithIntl(<ContactForm whatsappHref={whatsappHref} />);
    fireEvent.click(screen.getByRole('radio', { name: 'A short stay' }));
    type('Your name', 'Leila');
    type('Phone or WhatsApp', '+212 661 234 567');
    fireEvent.click(screen.getByRole('radio', { name: 'Marrakech' }));
    type('Your message', 'Is the riad free for the first week of May?');
    fireEvent.click(screen.getByRole('checkbox', { name: /I agree that Riva uses these details/ }));
    document.querySelector<HTMLInputElement>('input[name="startedAt"]')!.value = '1';
    await act(async () => send());
    expect(await screen.findByRole('heading', { name: 'Thank you, Leila.' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Message us on WhatsApp' })).toHaveAttribute(
      'href',
      whatsappHref,
    );
    expect(screen.getByRole('link', { name: 'Browse homes' })).toHaveAttribute(
      'href',
      '/en/properties',
    );
  });

  it('links the privacy policy from the consent box', () => {
    renderWithIntl(<ContactForm whatsappHref={whatsappHref} />, { locale: 'fr' });
    expect(screen.getByRole('link', { name: /confidentialit/i })).toHaveAttribute(
      'href',
      '/fr/legal/privacy',
    );
  });
});
