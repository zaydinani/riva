'use client';

import clsx from 'clsx';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useState } from 'react';
import { emphasis } from '@/components/ui/Heading';
import { Icon } from '@/components/ui/Icon';
import type { Locale } from '@/i18n/routing';
import { addMonths, canPickDay, dayState, monthGrid, monthOf } from '@/lib/booking/stayDates';
import { formatDate, intlLocale } from '@/lib/format';
import { PropertyBlock } from '../PropertyBlock';
import { noon, useStayBooking, useStayHint } from '../StayBooking';
import styles from './StayCalendar.module.scss';

/** How many months ahead a stay can start. */
const monthsAhead = 11;

const stateClass = {
  past: styles.stayCalendarDayOff,
  booked: styles.stayCalendarDayBooked,
  end: styles.stayCalendarDayEnd,
  inside: styles.stayCalendarDayIn,
  free: undefined,
} as const;

/**
 * "Choose your dates": two months side by side (stacked on phones), booked nights struck through,
 * the chosen stay filled. First click = check-in, second = check-out (at least the minimum stay,
 * with no booked night in between). Every day is a button named by its full date and state.
 */
export function StayCalendar() {
  const t = useTranslations('property.calendar');
  const locale = useLocale() as Locale;
  const { rules, selection, pick, clear } = useStayBooking();
  const hint = useStayHint();
  const [offset, setOffset] = useState(0);
  const first = addMonths(monthOf(rules.today), offset);
  const months = [first, addMonths(first, 1)];

  const monthName = new Intl.DateTimeFormat(intlLocale(locale), {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
  const weekday = new Intl.DateTimeFormat(intlLocale(locale), {
    weekday: 'short',
    timeZone: 'UTC',
  });
  // 2024-01-01 was a Monday: the week starts on Monday.
  const weekdays = Array.from({ length: 7 }, (_, index) =>
    weekday.format(new Date(Date.UTC(2024, 0, 1 + index, 12))),
  );

  const dayLabel = (day: string, state: keyof typeof stateClass) => {
    const date = formatDate(noon(day), locale, 'long');
    if (state === 'booked') return t('dayBooked', { date });
    if (state === 'past') return t('dayOff', { date });
    return date;
  };

  return (
    <PropertyBlock
      id="dates"
      titleId="dates-title"
      title={t.rich('title', { em: emphasis })}
      aside={
        <p className={styles.stayCalendarHint} aria-live="polite">
          {hint}
        </p>
      }
    >
      <div className={styles.stayCalendarNav}>
        <button
          type="button"
          className={styles.stayCalendarNavButton}
          aria-label={t('previous')}
          disabled={offset === 0}
          onClick={() => setOffset((value) => Math.max(0, value - 1))}
        >
          <Icon icon={ChevronLeft} mirrorInRtl />
        </button>
        <button
          type="button"
          className={styles.stayCalendarNavButton}
          aria-label={t('next')}
          disabled={offset >= monthsAhead}
          onClick={() => setOffset((value) => Math.min(monthsAhead, value + 1))}
        >
          <Icon icon={ChevronRight} mirrorInRtl />
        </button>
      </div>
      <div className={styles.stayCalendarMonths}>
        {months.map((month) => {
          const { blanks, days } = monthGrid(month);
          const name = monthName.format(new Date(noon(`${month}-01`)));
          return (
            <div key={month} role="group" aria-label={name}>
              <p className={styles.stayCalendarMonth} aria-hidden="true">
                {name}
              </p>
              <div className={styles.stayCalendarGrid}>
                {weekdays.map((label) => (
                  <span key={label} className={styles.stayCalendarDow} aria-hidden="true">
                    {label}
                  </span>
                ))}
                {Array.from({ length: blanks }, (_, index) => (
                  <span key={`blank-${index}`} aria-hidden="true" />
                ))}
                {days.map((day) => {
                  const state = dayState(day, selection, rules);
                  const selected = state === 'end' || state === 'inside';
                  return (
                    <button
                      key={day}
                      type="button"
                      className={clsx(styles.stayCalendarDay, stateClass[state])}
                      aria-label={dayLabel(day, state)}
                      aria-pressed={selected}
                      disabled={!canPickDay(day, selection, rules)}
                      onClick={() => pick(day)}
                    >
                      {Number(day.slice(8))}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
      <div className={styles.stayCalendarKey}>
        <span className={styles.stayCalendarKeyItem}>
          <i className={clsx(styles.stayCalendarSwatch, styles.stayCalendarSwatchYours)} />
          {t('yours')}
        </span>
        <span className={styles.stayCalendarKeyItem}>
          <i className={clsx(styles.stayCalendarSwatch, styles.stayCalendarSwatchBooked)} />
          {t('booked')}
        </span>
        <span className={styles.stayCalendarKeyItem}>
          <i className={styles.stayCalendarSwatch} />
          {t('free')}
        </span>
        <button
          type="button"
          className={styles.stayCalendarClear}
          onClick={clear}
          disabled={!selection.checkIn}
        >
          {t('clear')}
        </button>
      </div>
    </PropertyBlock>
  );
}
