import { act, fireEvent, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { NewsletterForm } from './NewsletterForm';

vi.mock('next/navigation', async (importOriginal) => ({
  ...(await importOriginal<Record<string, unknown>>()),
  usePathname: () => '/en',
}));

async function submit() {
  // Pretend the form was filled long ago, so the anti-bot timing check passes.
  document.querySelector<HTMLInputElement>('input[name="startedAt"]')!.value = '1';
  await act(async () => {
    fireEvent.submit(screen.getByRole('form', { name: 'New homes by email' }));
  });
}

describe('NewsletterForm', () => {
  it('shows field errors and focuses the first one', async () => {
    renderWithIntl(<NewsletterForm />);
    await submit();
    const email = screen.getByRole('textbox', { name: 'Email address' });
    expect(email).toHaveAttribute('aria-invalid', 'true');
    expect(email).toHaveFocus();
    expect(screen.getByText('Enter an email address like name@example.com.')).toBeInTheDocument();
    expect(screen.getByText('Tick the box to agree to receive the emails.')).toBeInTheDocument();
  });

  it('thanks the visitor once the email and consent are valid', async () => {
    vi.spyOn(console, 'info').mockImplementation(() => {});
    renderWithIntl(<NewsletterForm />);
    fireEvent.change(screen.getByRole('textbox', { name: 'Email address' }), {
      target: { value: 'name@example.com' },
    });
    fireEvent.click(screen.getByRole('checkbox'));
    await submit();
    expect(await screen.findByRole('status')).toHaveTextContent(/next email with new homes/);
  });
});
