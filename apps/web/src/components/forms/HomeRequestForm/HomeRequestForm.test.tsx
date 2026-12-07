import { act, fireEvent, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { HomeRequestForm } from './HomeRequestForm';

vi.mock('next/navigation', async (importOriginal) => ({
  ...(await importOriginal<Record<string, unknown>>()),
  usePathname: () => '/en/find-a-home',
}));

const ranges = {
  buy: [500_000, 20_000_000],
  rent: [4_000, 60_000],
  stay: [500, 10_000],
} as const satisfies Record<string, [number, number]>;

function renderForm() {
  return renderWithIntl(
    <HomeRequestForm
      budgetRanges={{ buy: [...ranges.buy], rent: [...ranges.rent], stay: [...ranges.stay] }}
      whatsappHref="https://wa.me/212600000000?text=Hello"
    />,
  );
}

const next = () => fireEvent.click(screen.getByRole('button', { name: 'Continue' }));
const choose = (name: string | RegExp) =>
  fireEvent.click(screen.getByRole('radio', { name }) ?? screen.getByRole('checkbox', { name }));
const type = (name: string, value: string) =>
  fireEvent.change(screen.getByRole('textbox', { name }), { target: { value } });

describe('HomeRequestForm', () => {
  it('checks each step before the next one', () => {
    renderForm();
    expect(screen.getByText('Step 1 of 4 · What')).toBeInTheDocument();
    next();
    expect(screen.getByText('Choose buy, rent or short stay.')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('radio', { name: 'Book a short stay' }));
    expect(screen.queryByText('Choose buy, rent or short stay.')).not.toBeInTheDocument();
    next();
    expect(screen.getByText('Step 2 of 4 · Where and budget')).toBeInTheDocument();
    // The budget follows the offer chosen in step 1.
    expect(screen.getByText('Budget per night')).toBeInTheDocument();
    next();
    expect(screen.getByText('Choose at least one city.')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Back' }));
    expect(screen.getByText('Step 1 of 4 · What')).toBeInTheDocument();
  });

  it('lists every answer for review, then thanks the visitor', async () => {
    vi.spyOn(console, 'info').mockImplementation(() => {});
    renderForm();
    choose('Rent long term');
    fireEvent.click(screen.getByRole('checkbox', { name: 'Riad' }));
    next();
    fireEvent.click(screen.getByRole('checkbox', { name: 'Casablanca' }));
    type('Up to', '20000');
    fireEvent.click(screen.getByRole('radio', { name: 'No rush' }));
    next();
    type('Your name', 'Amina');
    type('Phone or WhatsApp', '+212 612 345 678');
    fireEvent.click(screen.getByRole('checkbox', { name: /I agree that Riva contacts me/ }));
    next();

    // The step panel and its review section share the name; the review comes last.
    const where = screen.getAllByRole('region', { name: 'Where and budget' }).at(-1)!;
    expect(within(where).getByText('Casablanca')).toBeInTheDocument();
    expect(within(where).getByText(/^Up to 20,000/)).toBeInTheDocument();
    const what = screen.getAllByRole('region', { name: 'What' }).at(-1)!;
    expect(within(what).getByText('Riad')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Edit: What' }));
    expect(screen.getByText('Step 1 of 4 · What')).toBeInTheDocument();
    next();
    next();
    next();

    document.querySelector<HTMLInputElement>('input[name="startedAt"]')!.value = '1';
    await act(async () => {
      // The first is the step button; the second only shows without JavaScript.
      fireEvent.click(screen.getAllByRole('button', { name: 'Send my request' })[0]!);
    });
    expect(await screen.findByRole('heading', { name: 'Thank you, Amina.' })).toHaveFocus();
    expect(screen.getByRole('link', { name: 'Message us on WhatsApp' })).toHaveAttribute(
      'href',
      'https://wa.me/212600000000?text=Hello',
    );
  });
});
