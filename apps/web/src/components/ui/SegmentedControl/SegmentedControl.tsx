import clsx from 'clsx';
import type { ReactNode } from 'react';
import { Link } from '@/i18n/navigation';
import styles from './SegmentedControl.module.scss';

export type SegmentOption = {
  value: string;
  label: ReactNode;
  /** An element, e.g. `<Icon icon={House} />` (elements can cross from server to client). */
  icon?: ReactNode;
  /** Number of results, shown after the label. */
  count?: number;
  /** When set, the option is a link (filters kept in the URL) instead of a button. */
  href?: string;
};

type SegmentedControlProps = {
  /** Names the group for screen readers ("Buy, rent or stay"). */
  label: string;
  options: SegmentOption[];
  value: string;
  /** Called with the chosen value (button options only). */
  onChange?: (value: string) => void;
  tone?: 'default' | 'inverse';
  /** Stretch the options to fill the row. */
  fullWidth?: boolean;
  className?: string;
};

/**
 * One choice among a few (All / Buy / Rent / Short stay). Buttons report `aria-pressed`;
 * link options mark the current one with `aria-current`.
 */
export function SegmentedControl({
  label,
  options,
  value,
  onChange,
  tone = 'default',
  fullWidth = false,
  className,
}: SegmentedControlProps) {
  return (
    <div
      role="group"
      aria-label={label}
      className={clsx(
        styles.segmented,
        tone === 'inverse' && styles.segmentedInverse,
        fullWidth && styles.segmentedFullWidth,
        className,
      )}
    >
      {options.map((option) => {
        const selected = option.value === value;
        const content = (
          <>
            {option.icon}
            <span>{option.label}</span>
            {option.count !== undefined && (
              <>
                {/* The space keeps "Buy 9" apart for screen readers (flex ignores it on screen). */}{' '}
                <span className={styles.segmentedCount}>{option.count}</span>
              </>
            )}
          </>
        );
        const classes = clsx(styles.segmentedOption, selected && styles.segmentedOptionIsSelected);

        if (option.href !== undefined) {
          return (
            <Link
              key={option.value}
              href={option.href}
              className={classes}
              aria-current={selected ? 'page' : undefined}
            >
              {content}
            </Link>
          );
        }
        return (
          <button
            key={option.value}
            type="button"
            className={classes}
            aria-pressed={selected}
            onClick={() => onChange?.(option.value)}
          >
            {content}
          </button>
        );
      })}
    </div>
  );
}
