import { act, fireEvent, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { todayInShop } from '@/lib/format';
import { ViewingRequest } from './ViewingRequest';

vi.mock('next/navigation', async (importOriginal) => ({
  ...(await importOriginal<Record<string, unknown>>()),
  usePathname: () => '/en',
}));

function renderCard() {
  renderWithIntl(
    <ViewingRequest
      listingId="l-0142"
      advisorName="Omar"
      advisorCard={<p>Omar Benali</p>}
      whatsappHref="https://wa.me/212600000000?text=Hello"
      builtOn={todayInShop()}
    />,
  );
}

async function submit() {
  document.querySelector<HTMLInputElement>('input[name="startedAt"]')!.value = '1';
  await act(async () => {
    fireEvent.click(screen.getByRole('button', { name: /^Request / }));
  });
}

describe('ViewingRequest', () => {
  it('offers days and times, the first ones chosen', () => {
    renderCard();
    expect(screen.getAllByRole('button', { pressed: true })).toHaveLength(2);
    fireEvent.click(screen.getByRole('button', { name: '16:00' }));
    expect(screen.getByRole('button', { name: '16:00' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: /^Request .*16:00/ })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Ask Omar on WhatsApp' })).toHaveAttribute(
      'href',
      'https://wa.me/212600000000?text=Hello',
    );
  });

  it('shows errors, then thanks the visitor', async () => {
    vi.spyOn(console, 'info').mockImplementation(() => {});
    renderCard();
    await submit();
    expect(screen.getByText('Write a phone number we can reach on WhatsApp.')).toBeInTheDocument();

    fireEvent.change(screen.getByRole('textbox', { name: 'Your name' }), {
      target: { value: 'Amina' },
    });
    fireEvent.change(screen.getByRole('textbox', { name: 'Phone or WhatsApp' }), {
      target: { value: '+212 612 345 678' },
    });
    await submit();
    expect(await screen.findByText(/Thank you, Amina. Omar will confirm/)).toBeInTheDocument();
  });
});
