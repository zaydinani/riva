'use client';

import clsx from 'clsx';
import { useId, useState, type ReactNode } from 'react';
import styles from './Switch.module.scss';

type SwitchProps = {
  label: ReactNode;
  /** Controlled value; leave out and use `defaultChecked` to let the switch keep its own state. */
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  /** Sends "on" with this name in a regular form submit. */
  name?: string;
  disabled?: boolean;
  className?: string;
};

/** On/off setting ("Hide homes under offer"). The whole row is the control. */
export function Switch({
  label,
  checked,
  defaultChecked = false,
  onCheckedChange,
  name,
  disabled,
  className,
}: SwitchProps) {
  const [internal, setInternal] = useState(defaultChecked);
  const isOn = checked ?? internal;
  const labelId = useId();

  function toggle() {
    const next = !isOn;
    if (checked === undefined) setInternal(next);
    onCheckedChange?.(next);
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isOn}
      aria-labelledby={labelId}
      disabled={disabled}
      onClick={toggle}
      className={clsx(styles.switchRow, isOn && styles.switchRowIsOn, className)}
    >
      <span id={labelId} className={styles.switchLabel}>
        {label}
      </span>
      <span className={styles.switchTrack} aria-hidden="true">
        <span className={styles.switchThumb} />
      </span>
      {name && isOn && <input type="hidden" name={name} value="on" />}
    </button>
  );
}
