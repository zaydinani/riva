import { act, fireEvent, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { DataRequestForm } from './DataRequestForm';

vi.mock('next/navigation', async (importOriginal) => ({
  ...(await importOriginal<Record<string, unknown>>()),
  usePathname: () => '/en/legal/data-request',
}));

const type = (name: string | RegExp, value: string) =>
  fireEvent.change(screen.getByRole('textbox', { name }), { target: { value } });
const send = () => fireEvent.click(screen.getByRole('button', { name: 'Send the request' }));

describe('DataRequestForm', () => {
  it('lists what needs a look and clears an error once answered', () => {
    renderWithIntl(<DataRequestForm />);
    send();
    expect(screen.getByText('Some answers need a look before we can send.')).toBeInTheDocument();
    expect(screen.getByText('Choose what you would like.')).toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: 'Email' })).toHaveAttribute('aria-invalid', 'true');
    expect(screen.queryByText('Keep the details under 1,000 characters.')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('radio', { name: 'Delete my data' }));
    expect(screen.queryByText('Choose what you would like.')).not.toBeInTheDocument();
  });

  it('sends a complete request and says what happens next', async () => {
    vi.spyOn(console, 'info').mockImplementation(() => {});
    renderWithIntl(<DataRequestForm />);
    fireEvent.click(screen.getByRole('radio', { name: 'See the data you hold about me' }));
    type('Your name', 'Omar Benali');
    type(/^Email/, 'omar@mail.ma');
    document.querySelector<HTMLInputElement>('input[name="startedAt"]')!.value = '1';
    await act(async () => send());
    expect(await screen.findByRole('heading', { name: 'Request received.' })).toBeInTheDocument();
    expect(screen.getByText('We confirm by email that the address is yours.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Back to the home page' })).toHaveAttribute(
      'href',
      '/en',
    );
  });
});
