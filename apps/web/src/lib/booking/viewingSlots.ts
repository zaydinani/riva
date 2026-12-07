import { addDays } from './stayDates';

/*
 * When visitors can ask to see a home: six days a week (closed on Sunday), at four times.
 * Pure, so the card in the browser and the server check agree.
 */

export const viewingTimes = ['10:00', '12:00', '16:00', '18:00'] as const;
export type ViewingTime = (typeof viewingTimes)[number];

/** How far ahead a viewing can be asked for, in days. */
export const viewingWindowDays = 14;

function isSunday(date: string): boolean {
  return new Date(`${date}T00:00:00Z`).getUTCDay() === 0;
}

/** The next `count` viewing days after `today` (Sundays skipped). */
export function viewingDays(today: string, count = 4): string[] {
  const days: string[] = [];
  for (let offset = 1; days.length < count; offset += 1) {
    const day = addDays(today, offset);
    if (!isSunday(day)) days.push(day);
  }
  return days;
}

/** Is `day` a day a viewing can be booked for, seen from `today`? */
export function isViewingDay(day: string, today: string): boolean {
  return day > today && day <= addDays(today, viewingWindowDays) && !isSunday(day);
}

export function isViewingTime(time: string): time is ViewingTime {
  return (viewingTimes as readonly string[]).includes(time);
}
