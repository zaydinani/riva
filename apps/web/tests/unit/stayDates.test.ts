import { describe, expect, it } from 'vitest';
import {
  addDays,
  addMonths,
  canPickDay,
  dayState,
  monthGrid,
  pickStayDay,
  stayCost,
  stayProblem,
  type StayRules,
} from '@/lib/booking/stayDates';

const rules: StayRules = {
  minNights: 2,
  bookedNights: ['2026-12-19', '2026-12-20'],
  today: '2026-12-06',
};

describe('stay dates', () => {
  it('moves dates across months and years', () => {
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
    expect(addMonths('2026-12', 1)).toBe('2027-01');
    expect(addMonths('2027-01', -1)).toBe('2026-12');
  });

  it('lays a month out from Monday', () => {
    // 1 December 2026 is a Tuesday: one empty cell first.
    const { blanks, days } = monthGrid('2026-12');
    expect(blanks).toBe(1);
    expect(days).toHaveLength(31);
    expect(days[0]).toBe('2026-12-01');
    expect(monthGrid('2027-02').days).toHaveLength(28);
  });

  it('refuses past, too short and overlapping stays', () => {
    expect(stayProblem('2026-12-06', '2026-12-09', rules)).toBe('past');
    expect(stayProblem('2026-12-10', '2026-12-11', rules)).toBe('too-short');
    expect(stayProblem('2026-12-17', '2026-12-21', rules)).toBe('overlaps');
    // Leaving on the morning of a booked night is fine.
    expect(stayProblem('2026-12-16', '2026-12-19', rules)).toBeUndefined();
  });

  it('picks check-in, then check-out, and keeps the reason of a refusal', () => {
    let selection = pickStayDay({}, '2026-12-12', rules);
    expect(selection).toEqual({ checkIn: '2026-12-12' });
    expect(pickStayDay(selection, '2026-12-13', rules)).toEqual({
      checkIn: '2026-12-12',
      problem: 'too-short',
    });
    selection = pickStayDay(selection, '2026-12-15', rules);
    expect(selection).toEqual({ checkIn: '2026-12-12', checkOut: '2026-12-15' });
    // A pick after a full stay starts again.
    expect(pickStayDay(selection, '2026-12-22', rules)).toEqual({ checkIn: '2026-12-22' });
    expect(pickStayDay({ checkIn: '2026-12-16' }, '2026-12-22', rules)).toEqual({
      checkIn: '2026-12-16',
      problem: 'overlaps',
    });
  });

  it('lets a booked day be picked only as the end of a valid stay', () => {
    expect(canPickDay('2026-12-05', {}, rules)).toBe(false);
    expect(canPickDay('2026-12-19', {}, rules)).toBe(false);
    expect(canPickDay('2026-12-19', { checkIn: '2026-12-16' }, rules)).toBe(true);
    expect(canPickDay('2026-12-20', { checkIn: '2026-12-16' }, rules)).toBe(false);
  });

  it('describes each day of the calendar', () => {
    const selection = { checkIn: '2026-12-12', checkOut: '2026-12-15' };
    expect(dayState('2026-12-12', selection, rules)).toBe('end');
    expect(dayState('2026-12-13', selection, rules)).toBe('inside');
    expect(dayState('2026-12-01', selection, rules)).toBe('past');
    expect(dayState('2026-12-19', selection, rules)).toBe('booked');
    expect(dayState('2026-12-22', selection, rules)).toBe('free');
  });

  it('adds the nights and the cleaning', () => {
    expect(stayCost(3200, 3, 400)).toEqual({ nightsCost: 9600, cleaningFee: 400, total: 10000 });
  });
});
