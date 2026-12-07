import { fireEvent, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { addDays } from '@/lib/booking/stayDates';
import { todayInShop } from '@/lib/format';
import { StayBookingProvider } from '../StayBooking';
import { StayCalendar } from './StayCalendar';

const today = todayInShop();
const dayButton = (day: string) =>
  screen.getByRole('button', {
    name: new RegExp(
      `^${new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(`${day}T12:00:00Z`))}`,
    ),
  });

function renderCalendar(bookedNights: string[] = []) {
  renderWithIntl(
    <StayBookingProvider minNights={2} bookedNights={bookedNights} maxGuests={4} builtOn={today}>
      <StayCalendar />
    </StayBookingProvider>,
  );
}

describe('StayCalendar', () => {
  it('picks a stay and clears it', () => {
    renderCalendar();
    expect(screen.getByRole('button', { name: 'Previous months' })).toBeDisabled();
    fireEvent.click(dayButton(addDays(today, 1)));
    fireEvent.click(dayButton(addDays(today, 3)));
    expect(screen.getByText(/^2 nights · /)).toBeInTheDocument();
    expect(dayButton(addDays(today, 2))).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(screen.getByRole('button', { name: 'Clear dates' }));
    expect(screen.getByText('Pick your check-in day')).toBeInTheDocument();
  });

  it('marks booked nights and refuses a stay across them', () => {
    const booked = addDays(today, 3);
    renderCalendar([booked]);
    expect(dayButton(booked)).toBeDisabled();
    fireEvent.click(dayButton(addDays(today, 1)));
    // The booked night can still be the check-out morning.
    expect(dayButton(booked)).toBeEnabled();
    fireEvent.click(dayButton(addDays(today, 5)));
    expect(screen.getByText(/Some nights in between are booked/)).toBeInTheDocument();
  });

  it('moves to later months', () => {
    renderCalendar();
    fireEvent.click(screen.getByRole('button', { name: 'Next months' }));
    expect(screen.getByRole('button', { name: 'Previous months' })).toBeEnabled();
  });
});
