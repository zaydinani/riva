import { act, fireEvent, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { BrochureRequest } from './BrochureRequest';

describe('BrochureRequest', () => {
  it('opens an email field and confirms the address', async () => {
    vi.spyOn(console, 'info').mockImplementation(() => {});
    renderWithIntl(<BrochureRequest listingId="l-0142" />);
    fireEvent.click(screen.getByRole('button', { name: 'Send me the details' }));
    fireEvent.change(screen.getByRole('textbox', { name: 'Email address' }), {
      target: { value: 'a@b.co' },
    });
    document.querySelector<HTMLInputElement>('input[name="startedAt"]')!.value = '1';
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Send' }));
    });
    expect(await screen.findByText(/on their way to a@b.co/)).toBeInTheDocument();
  });

  it('refuses a wrong address', async () => {
    renderWithIntl(<BrochureRequest listingId="l-0142" />);
    fireEvent.click(screen.getByRole('button', { name: 'Send me the details' }));
    fireEvent.change(screen.getByRole('textbox', { name: 'Email address' }), {
      target: { value: 'nope' },
    });
    document.querySelector<HTMLInputElement>('input[name="startedAt"]')!.value = '1';
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Send' }));
    });
    expect(await screen.findByText('Write a valid email address.')).toBeInTheDocument();
  });
});
