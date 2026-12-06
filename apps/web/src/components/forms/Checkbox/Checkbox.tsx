import clsx from 'clsx';
import { Check } from 'lucide-react';
import { useId, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { Icon } from '@/components/ui/Icon';
import { FieldError, fieldDescriptionIds } from '../Field';
import styles from './Checkbox.module.scss';

type CheckboxProps = Omit<ComponentPropsWithoutRef<'input'>, 'type' | 'children'> & {
  /** May contain a link (e.g. consent with a privacy link). */
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
};

/** Square checkbox with its label; the whole row is clickable and at least 44px high. */
export function Checkbox({ label, hint, error, id, className, ...inputProps }: CheckboxProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  return (
    <div className={clsx(styles.checkbox, className)}>
      <label className={styles.checkboxRow} htmlFor={inputId}>
        <span className={styles.checkboxBox}>
          <input
            id={inputId}
            type="checkbox"
            className={styles.checkboxInput}
            aria-invalid={error ? true : undefined}
            aria-describedby={fieldDescriptionIds(inputId, hint, error)}
            {...inputProps}
          />
          <Icon icon={Check} size="sm" className={styles.checkboxMark} />
        </span>
        <span className={styles.checkboxLabel}>{label}</span>
      </label>
      {hint && (
        <p className={styles.checkboxHint} id={`${inputId}-hint`}>
          {hint}
        </p>
      )}
      {error && <FieldError id={`${inputId}-error`}>{error}</FieldError>}
    </div>
  );
}
