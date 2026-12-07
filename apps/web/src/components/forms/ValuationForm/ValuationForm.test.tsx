import { act, fireEvent, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { OwnerIntentProvider, useOwnerIntent } from '@/components/sections/OwnerIntent';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { ValuationForm } from './ValuationForm';

vi.mock('next/navigation', async (importOriginal) => ({
  ...(await importOriginal<Record<string, unknown>>()),
  usePathname: () => '/en/list-your-property',
}));

function SwitchStandIn() {
  const { intent, setIntent } = useOwnerIntent();
  return (
    <button type="button" onClick={() => setIntent('stay')}>
      switch: {intent}
    </button>
  );
}

function renderForm() {
  return renderWithIntl(
    <OwnerIntentProvider>
      <SwitchStandIn />
      <ValuationForm callbackHours={48} whatsappHref="https://wa.me/212600000000?text=Hi" />
    </OwnerIntentProvider>,
  );
}

const type = (name: string | RegExp, value: string) =>
  fireEvent.change(screen.getByRole('textbox', { name }), { target: { value } });

describe('ValuationForm', () => {
  it('follows the switch and moves it in turn', () => {
    renderForm();
    expect(screen.getByRole('radio', { name: 'Sell' })).toBeChecked();
    fireEvent.click(screen.getByText('switch: sell'));
    expect(screen.getByRole('radio', { name: 'Rent for short stays' })).toBeChecked();
    fireEvent.click(screen.getByRole('radio', { name: 'Rent out' }));
    expect(screen.getByText('switch: rent')).toBeInTheDocument();
  });

  it('lists what needs a look and clears an error once answered', () => {
    renderForm();
    fireEvent.click(screen.getByRole('button', { name: 'Ask for my valuation' }));
    expect(screen.getByText('Some answers need a look.')).toBeInTheDocument();
    expect(screen.getByText('Choose the city.')).toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: 'Living area (m²)' })).toHaveAttribute(
      'aria-invalid',
      'true',
    );
    fireEvent.click(screen.getByRole('radio', { name: 'Tangier' }));
    expect(screen.queryByText('Choose the city.')).not.toBeInTheDocument();
    expect(screen.getByRole('radio', { name: '5 bedrooms or more' })).toBeInTheDocument();
  });

  it('sends a complete request and thanks the owner', async () => {
    vi.spyOn(console, 'info').mockImplementation(() => {});
    renderForm();
    fireEvent.click(screen.getByRole('radio', { name: 'Casablanca' }));
    fireEvent.click(screen.getByRole('radio', { name: 'Apartment' }));
    type('Living area (m²)', '128');
    type(/^Address or area/, 'Boulevard d’Anfa, Racine');
    type('Your name', 'Leila');
    type('Phone or WhatsApp', '+212 661 234 567');
    fireEvent.click(screen.getByRole('checkbox', { name: /I agree that Riva contacts me/ }));
    document.querySelector<HTMLInputElement>('input[name="startedAt"]')!.value = '1';
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Ask for my valuation' }));
    });
    expect(await screen.findByRole('heading', { name: 'Thank you, Leila.' })).toHaveFocus();
    expect(screen.getByRole('status')).toHaveTextContent('within 48 hours');
    expect(screen.getByRole('link', { name: 'Message us on WhatsApp' })).toHaveAttribute(
      'href',
      'https://wa.me/212600000000?text=Hi',
    );
  });
});
