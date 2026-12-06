'use client';

import clsx from 'clsx';
import { useEffect, useRef, type ReactNode } from 'react';
import styles from './ChoiceTile.module.scss';

const variantClass = {
  tab: styles.choiceTileTab,
  city: styles.choiceTileCity,
  type: styles.choiceTileType,
  step: styles.choiceTileStep,
  feature: styles.choiceTileFeature,
  switch: styles.choiceTileSwitch,
} as const;

export type ChoiceTileVariant = keyof typeof variantClass;

type ChoiceTileProps = {
  type: 'radio' | 'checkbox';
  name: string;
  value: string;
  /** The state the server rendered from the URL; the box follows it when the URL changes. */
  checked: boolean;
  /** `id` of the form the input belongs to, when it sits outside it. */
  form?: string;
  variant?: ChoiceTileVariant;
  icon?: ReactNode;
  /** Number of results, shown after the label (tabs). */
  count?: number;
  /** Full name when the visible label is short ("5+" → "At least 5 bedrooms"). */
  ariaLabel?: string;
  children: ReactNode;
  className?: string;
};

/**
 * A real radio button or checkbox drawn as a tile, tab, chip or switch. Being a native input it
 * works in a plain form submit, reads as "checked" to screen readers and shows its state at once.
 */
export function ChoiceTile({
  type,
  name,
  value,
  checked,
  form,
  variant = 'step',
  icon,
  count,
  ariaLabel,
  children,
  className,
}: ChoiceTileProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  // `defaultChecked` only applies on the first render: after a client navigation (another
  // filter, "Clear all") the box must follow the new URL.
  useEffect(() => {
    if (inputRef.current) inputRef.current.checked = checked;
  }, [checked]);

  return (
    <label className={clsx(styles.choiceTile, variantClass[variant], className)}>
      <input
        ref={inputRef}
        className={styles.choiceTileInput}
        type={type}
        name={name}
        value={value}
        form={form}
        defaultChecked={checked}
        aria-label={ariaLabel}
        role={variant === 'switch' ? 'switch' : undefined}
      />
      <span className={styles.choiceTileFace}>
        {icon}
        <span className={styles.choiceTileLabel}>{children}</span>
        {count !== undefined && <span className={styles.choiceTileCount}>{count}</span>}
        {variant === 'switch' && (
          <span className={styles.choiceTileTrack} aria-hidden="true">
            <span className={styles.choiceTileThumb} />
          </span>
        )}
      </span>
    </label>
  );
}
