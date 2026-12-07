'use client';

import { useLocale, useTranslations } from 'next-intl';
import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import type { Locale } from '@/i18n/routing';
import {
  nightsBetween,
  pickStayDay,
  type StayRules,
  type StaySelection,
} from '@/lib/booking/stayDates';
import { useShopToday } from '@/lib/booking/useShopToday';
import { formatDate } from '@/lib/format';

type StayBookingValue = {
  rules: StayRules;
  selection: StaySelection;
  pick: (day: string) => void;
  clear: () => void;
  guests: number;
  setGuests: (guests: number) => void;
  maxGuests: number;
  /** Nights of the chosen stay (0 until both dates are set). */
  nights: number;
};

const StayBookingContext = createContext<StayBookingValue | null>(null);

type StayBookingProviderProps = {
  minNights: number;
  bookedNights: readonly string[];
  maxGuests: number;
  /** `YYYY-MM-DD` when the page was built (the browser then uses its own day). */
  builtOn: string;
  children: ReactNode;
};

/**
 * Shares the chosen dates and guests between the calendar (in the page) and the booking card
 * (beside it), so picking a day in one updates the other.
 */
export function StayBookingProvider({
  minNights,
  bookedNights,
  maxGuests,
  builtOn,
  children,
}: StayBookingProviderProps) {
  const today = useShopToday(builtOn);
  const rules = useMemo(
    () => ({ minNights, bookedNights, today }),
    [minNights, bookedNights, today],
  );
  const [selection, setSelection] = useState<StaySelection>({});
  const [guests, setGuestCount] = useState(Math.min(2, maxGuests));

  const value = useMemo<StayBookingValue>(
    () => ({
      rules,
      selection,
      pick: (day) => setSelection((current) => pickStayDay(current, day, rules)),
      clear: () => setSelection({}),
      guests,
      setGuests: (count) => setGuestCount(Math.min(maxGuests, Math.max(1, count))),
      maxGuests,
      nights:
        selection.checkIn && selection.checkOut
          ? nightsBetween(selection.checkIn, selection.checkOut)
          : 0,
    }),
    [rules, selection, guests, maxGuests],
  );

  return <StayBookingContext.Provider value={value}>{children}</StayBookingContext.Provider>;
}

export function useStayBooking(): StayBookingValue {
  const value = useContext(StayBookingContext);
  if (!value) throw new Error('useStayBooking must be used inside <StayBookingProvider>');
  return value;
}

/** Midday, so the shop's time zone can never move the date. */
export const noon = (day: string) => `${day}T12:00:00Z`;

/** The line that guides the visitor: what to pick next, why a day was refused, or the stay. */
export function useStayHint(): string {
  const t = useTranslations('property.calendar');
  const locale = useLocale() as Locale;
  const { selection, rules, nights } = useStayBooking();
  const { checkIn, checkOut, problem } = selection;
  if (checkIn && checkOut) {
    return t('range', {
      count: nights,
      from: formatDate(noon(checkIn), locale, 'short'),
      to: formatDate(noon(checkOut), locale, 'short'),
    });
  }
  if (problem === 'too-short') return t('tooShort', { count: rules.minNights });
  if (problem === 'overlaps') return t('overlaps');
  return checkIn ? t('pickOut', { count: rules.minNights }) : t('pickIn');
}
