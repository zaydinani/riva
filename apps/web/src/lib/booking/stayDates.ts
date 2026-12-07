import { daysBetween } from '@/lib/format/days';

/*
 * Dates of a short stay, as `YYYY-MM-DD` strings (the shop's calendar days). No imports beyond a
 * pure helper, so the calendar in the browser and the server check share the same rules.
 */

/** `date` moved by whole days. */
export function addDays(date: string, days: number): string {
  const value = new Date(`${date}T00:00:00Z`);
  value.setUTCDate(value.getUTCDate() + days);
  return value.toISOString().slice(0, 10);
}

/** Nights between check-in and check-out. */
export function nightsBetween(checkIn: string, checkOut: string): number {
  return daysBetween(checkIn, checkOut);
}

/** Is one of the nights from check-in to the night before check-out already booked? */
export function overlapsBooked(
  checkIn: string,
  checkOut: string,
  bookedNights: readonly string[],
): boolean {
  return bookedNights.some((night) => night >= checkIn && night < checkOut);
}

export type StayRules = {
  minNights: number;
  bookedNights: readonly string[];
  /** `YYYY-MM-DD` today in the shop's zone: arrivals start tomorrow. */
  today: string;
};

export type StayProblem = 'past' | 'order' | 'too-short' | 'overlaps';

/** Why these dates can't be booked, or `undefined` when they can. */
export function stayProblem(
  checkIn: string,
  checkOut: string,
  { minNights, bookedNights, today }: StayRules,
): StayProblem | undefined {
  if (checkIn <= today) return 'past';
  if (checkOut <= checkIn) return 'order';
  if (nightsBetween(checkIn, checkOut) < minNights) return 'too-short';
  if (overlapsBooked(checkIn, checkOut, bookedNights)) return 'overlaps';
  return undefined;
}

export type StaySelection = {
  checkIn?: string;
  checkOut?: string;
  /** Why the last check-out day picked was refused. */
  problem?: Extract<StayProblem, 'too-short' | 'overlaps'>;
};

/**
 * A day picked in the calendar. With only a check-in chosen, a later day becomes the check-out if
 * the stay is long enough and free; otherwise the check-in stays and the reason is kept. Any
 * other pick starts again from that day.
 */
export function pickStayDay(
  selection: StaySelection,
  day: string,
  rules: StayRules,
): StaySelection {
  const { checkIn, checkOut } = selection;
  if (checkIn && !checkOut && day > checkIn) {
    const problem = stayProblem(checkIn, day, rules);
    if (!problem) return { checkIn, checkOut: day };
    if (problem === 'too-short' || problem === 'overlaps') return { checkIn, problem };
  }
  return { checkIn: day };
}

/** What a day of the calendar can be. */
export type DayState = 'past' | 'booked' | 'end' | 'inside' | 'free';

/**
 * How a day looks: an end of the chosen stay, a night inside it, booked, past or free. A booked
 * day can still be the morning of a check-out, so it is only "booked" for display.
 */
export function dayState(day: string, selection: StaySelection, rules: StayRules): DayState {
  const { checkIn, checkOut } = selection;
  if (day === checkIn || day === checkOut) return 'end';
  if (checkIn && checkOut && day > checkIn && day < checkOut) return 'inside';
  if (day <= rules.today) return 'past';
  if (rules.bookedNights.includes(day)) return 'booked';
  return 'free';
}

/**
 * Can this day be picked? Past days never; a booked day only as the check-out that ends a valid
 * stay (the guest leaves that morning).
 */
export function canPickDay(day: string, selection: StaySelection, rules: StayRules): boolean {
  if (day <= rules.today) return false;
  if (!rules.bookedNights.includes(day)) return true;
  const { checkIn, checkOut } = selection;
  return Boolean(checkIn && !checkOut && day > checkIn && !stayProblem(checkIn, day, rules));
}

/** Price of a stay in whole dirhams: the nights, the one-off cleaning and the total. */
export function stayCost(nightly: number, nights: number, cleaningFee: number) {
  const nightsCost = nightly * nights;
  return { nightsCost, cleaningFee, total: nightsCost + cleaningFee };
}

/** `YYYY-MM` of a date. */
export function monthOf(date: string): string {
  return date.slice(0, 7);
}

/** `YYYY-MM` moved by whole months. */
export function addMonths(month: string, count: number): string {
  const [year = 0, index = 1] = month.split('-').map(Number);
  const value = new Date(Date.UTC(year, index - 1 + count, 1));
  return value.toISOString().slice(0, 7);
}

/**
 * The days of a month, weeks starting on Monday: `blanks` empty cells before the 1st, then every
 * date of the month.
 */
export function monthGrid(month: string): { blanks: number; days: string[] } {
  const [year = 0, index = 1] = month.split('-').map(Number);
  const first = new Date(Date.UTC(year, index - 1, 1)).getUTCDay();
  const count = new Date(Date.UTC(year, index, 0)).getUTCDate();
  return {
    blanks: (first + 6) % 7,
    days: Array.from({ length: count }, (_, day) => `${month}-${String(day + 1).padStart(2, '0')}`),
  };
}
