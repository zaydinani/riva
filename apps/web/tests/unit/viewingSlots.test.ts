import { describe, expect, it } from 'vitest';
import { isViewingDay, isViewingTime, viewingDays } from '@/lib/booking/viewingSlots';

describe('viewing slots', () => {
  it('offers the next four days after today, skipping Sundays', () => {
    // Saturday 5 December 2026: Sunday 6 is skipped.
    expect(viewingDays('2026-12-05')).toEqual([
      '2026-12-07',
      '2026-12-08',
      '2026-12-09',
      '2026-12-10',
    ]);
  });

  it('accepts days in the next two weeks, never today or a Sunday', () => {
    expect(isViewingDay('2026-12-07', '2026-12-06')).toBe(true);
    expect(isViewingDay('2026-12-06', '2026-12-06')).toBe(false);
    expect(isViewingDay('2026-12-13', '2026-12-06')).toBe(false);
    expect(isViewingDay('2026-12-21', '2026-12-06')).toBe(false);
  });

  it('knows the four times', () => {
    expect(isViewingTime('16:00')).toBe(true);
    expect(isViewingTime('15:00')).toBe(false);
  });
});
