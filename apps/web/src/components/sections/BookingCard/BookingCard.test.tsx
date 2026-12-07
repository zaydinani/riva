import { act, fireEvent, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { addDays, stayProblem } from '@/lib/booking/stayDates';
import { getListingPage } from '@/lib/data/listings';
import { todayInShop } from '@/lib/format';
import { StayBookingProvider } from '../StayBooking';
import { StayCalendar } from '../StayCalendar';
import { BookingCard } from './BookingCard';

vi.mock('next/navigation', async (importOriginal) => ({
  ...(await importOriginal<Record<string, unknown>>()),
  usePathname: () => '/en',
}));

const today = todayInShop();
const dayButton = (day: string) =>
  screen.getByRole('button', {
    name: new RegExp(
      `^${new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(`${day}T12:00:00Z`))}`,
    ),
  });

async function renderBooking() {
  const { listing, details } = (await getListingPage('family-villa-pool-marrakech'))!;
  const stay = details.stay!;
  renderWithIntl(
    <StayBookingProvider
      minNights={stay.minNights}
      bookedNights={stay.bookedNights}
      maxGuests={listing.guests ?? 1}
      builtOn={today}
    >
      <StayCalendar />
      <BookingCard
        listingId={listing.id}
        title="Family villa"
        reference={listing.ref}
        nightly={3200}
        cleaningFee={400}
        advisorName="Salma"
        advisorCard={<p>Salma Idrissi</p>}
      />
    </StayBookingProvider>,
  );
  return stay;
}

/** Picks the first free stay of `nights` nights shown in the calendar (this month and next). */
function pickStay(stay: { minNights: number; bookedNights: readonly string[] }, nights: number) {
  const rules = { ...stay, today };
  const from = Array.from({ length: 28 }, (_, index) => addDays(today, index + 1)).find(
    (day) => !stayProblem(day, addDays(day, nights), rules),
  )!;
  fireEvent.click(dayButton(from));
  fireEvent.click(dayButton(addDays(from, nights)));
}

describe('BookingCard', () => {
  it('prices the dates chosen in the calendar and counts guests', async () => {
    const stay = await renderBooking();
    expect(screen.getAllByText('Add date')).toHaveLength(2);
    pickStay(stay, 3);
    expect(screen.getByText(/× 3 nights/)).toBeInTheDocument();
    expect(screen.getByText(/10,000/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'One guest more' }));
    expect(
      decodeURIComponent(
        screen.getByRole('link', { name: 'Ask Salma on WhatsApp' }).getAttribute('href')!,
      ),
    ).toMatch(/3 guests/);
  });

  it('asks for dates first', async () => {
    await renderBooking();
    document.querySelector<HTMLInputElement>('input[name="startedAt"]')!.value = '1';
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Request to book' }));
    });
    expect(await screen.findByText('Choose your dates in the calendar first.')).toBeInTheDocument();
  });

  it('sends the request and confirms', async () => {
    vi.spyOn(console, 'info').mockImplementation(() => {});
    const stay = await renderBooking();
    pickStay(stay, 3);
    fireEvent.change(screen.getByRole('textbox', { name: 'Your name' }), {
      target: { value: 'Amina' },
    });
    fireEvent.change(screen.getByRole('textbox', { name: 'Phone or WhatsApp' }), {
      target: { value: '+212 612 345 678' },
    });
    document.querySelector<HTMLInputElement>('input[name="startedAt"]')!.value = '1';
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Request to book' }));
    });
    expect(await screen.findByText(/Thank you, Amina. Salma will confirm/)).toBeInTheDocument();
  });
});
