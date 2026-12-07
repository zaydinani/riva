import { act, renderHook } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import type { ReactNode } from 'react';
import { describe, expect, it } from 'vitest';
import { brand } from '@/brand.config';
import { addDays } from '@/lib/booking/stayDates';
import { todayInShop } from '@/lib/format';
import en from '@/messages/en.json';
import { StayBookingProvider, useStayBooking, useStayHint } from './StayBooking';

const today = todayInShop();

function wrapper({ children }: { children: ReactNode }) {
  return (
    <NextIntlClientProvider locale="en" messages={en} timeZone={brand.timeZone}>
      <StayBookingProvider minNights={2} bookedNights={[]} maxGuests={4} builtOn={today}>
        {children}
      </StayBookingProvider>
    </NextIntlClientProvider>
  );
}

describe('StayBookingProvider', () => {
  it('shares the chosen stay and keeps guests within the limit', () => {
    const { result } = renderHook(() => ({ ...useStayBooking(), hint: useStayHint() }), {
      wrapper,
    });
    expect(result.current.hint).toBe('Pick your check-in day');
    act(() => result.current.pick(addDays(today, 10)));
    expect(result.current.hint).toMatch(/^Now pick your check-out day/);
    act(() => result.current.pick(addDays(today, 13)));
    expect(result.current.nights).toBe(3);
    expect(result.current.hint).toMatch(/^3 nights · /);
    act(() => result.current.setGuests(9));
    expect(result.current.guests).toBe(4);
    act(() => result.current.clear());
    expect(result.current.nights).toBe(0);
  });

  it('must be used inside the provider', () => {
    expect(() => renderHook(() => useStayBooking())).toThrow();
  });
});
