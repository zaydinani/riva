'use client';

import clsx from 'clsx';
import { ChevronDown } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { Icon } from '@/components/ui/Icon';
import styles from './FilterField.module.scss';

type CommonProps = {
  name: string;
  label: string;
  /** Hide the label on screen (still read by screen readers). */
  hideLabel?: boolean;
  /** `inline` puts the label beside the field ("Sort by [Newest first]"). */
  layout?: 'stacked' | 'inline';
  /** `id` of the form the field belongs to, when it sits outside it. */
  form?: string;
  className?: string;
};

type NumberFieldProps = CommonProps & {
  kind: 'number';
  /** The value the server read from the URL. */
  value?: number;
  placeholder?: string;
};

type SelectFieldProps = CommonProps & {
  kind: 'select';
  value: string;
  options: { value: string; label: string }[];
};

export type FilterFieldProps = NumberFieldProps | SelectFieldProps;

/**
 * A small filter field (min / max number, or a select) that stays in step with the URL: after a
 * client navigation it shows the new value, unless the visitor is typing in it.
 */
export function FilterField(props: FilterFieldProps) {
  const ref = useRef<HTMLInputElement & HTMLSelectElement>(null);
  const shown =
    props.kind === 'number' ? (props.value === undefined ? '' : String(props.value)) : props.value;

  useEffect(() => {
    const element = ref.current;
    if (element && document.activeElement !== element) element.value = shown;
  }, [shown]);

  const label = (
    <span
      className={clsx(styles.filterFieldLabel, props.hideLabel && styles.filterFieldLabelHidden)}
    >
      {props.label}
    </span>
  );

  if (props.kind === 'select') {
    return (
      <label
        className={clsx(
          styles.filterField,
          props.layout === 'inline' && styles.filterFieldInline,
          props.className,
        )}
      >
        {label}
        <span className={styles.filterFieldSelectWrap}>
          <select
            ref={ref}
            name={props.name}
            form={props.form}
            defaultValue={shown}
            className={clsx(styles.filterFieldControl, styles.filterFieldSelect)}
          >
            {props.options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <Icon icon={ChevronDown} size="sm" className={styles.filterFieldChevron} />
        </span>
      </label>
    );
  }

  return (
    <label className={clsx(styles.filterField, props.className)}>
      {label}
      <input
        ref={ref}
        type="text"
        inputMode="numeric"
        autoComplete="off"
        name={props.name}
        form={props.form}
        defaultValue={shown}
        placeholder={props.placeholder}
        className={clsx(styles.filterFieldControl, styles.filterFieldNumber)}
      />
    </label>
  );
}
