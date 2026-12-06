import clsx from 'clsx';
import { useId, type ChangeEvent, type ReactNode } from 'react';
import { FieldError } from '../Field';
import styles from './RadioGroup.module.scss';

export type RadioOption = { value: string; label: ReactNode; disabled?: boolean };

type RadioGroupProps = {
  legend: ReactNode;
  name: string;
  options: RadioOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  error?: ReactNode;
  /** Options side by side from 640px. */
  inline?: boolean;
  className?: string;
};

/** A group of radio buttons in a fieldset with a legend. */
export function RadioGroup({
  legend,
  name,
  options,
  value,
  defaultValue,
  onChange,
  required,
  error,
  inline = false,
  className,
}: RadioGroupProps) {
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <fieldset
      className={clsx(styles.radioGroup, className)}
      aria-describedby={error ? errorId : undefined}
      aria-invalid={error ? true : undefined}
    >
      <legend className={styles.radioGroupLegend}>{legend}</legend>
      <div className={clsx(styles.radioGroupOptions, inline && styles.radioGroupIsInline)}>
        {options.map((option) => (
          <label key={option.value} className={styles.radioGroupOption}>
            <span className={styles.radioGroupControl}>
              <input
                type="radio"
                className={styles.radioGroupInput}
                name={name}
                value={option.value}
                disabled={option.disabled}
                required={required}
                {...(value !== undefined
                  ? { checked: value === option.value, onChange }
                  : { defaultChecked: defaultValue === option.value, onChange })}
              />
              <span className={styles.radioGroupDot} />
            </span>
            {option.label}
          </label>
        ))}
      </div>
      {error && <FieldError id={errorId}>{error}</FieldError>}
    </fieldset>
  );
}
