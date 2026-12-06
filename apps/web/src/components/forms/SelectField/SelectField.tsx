import clsx from 'clsx';
import { ChevronDown } from 'lucide-react';
import { useId, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { Icon } from '@/components/ui/Icon';
import fieldStyles from '../Field/Field.module.scss';
import { Field, fieldDescriptionIds } from '../Field';
import styles from './SelectField.module.scss';

export type SelectOption = { value: string; label: string; disabled?: boolean };

type SelectFieldProps = Omit<ComponentPropsWithoutRef<'select'>, 'children'> & {
  label: ReactNode;
  options: SelectOption[];
  /** First, empty choice ("Choose a city"); left out when not given. */
  placeholder?: string;
  hint?: ReactNode;
  error?: ReactNode;
  optional?: boolean;
};

/** Native select (best on phones) in the brand's field style. */
export function SelectField({
  label,
  options,
  placeholder,
  hint,
  error,
  optional,
  id,
  className,
  ...selectProps
}: SelectFieldProps) {
  const generatedId = useId();
  const selectId = id ?? generatedId;
  return (
    <Field
      id={selectId}
      label={label}
      hint={hint}
      error={error}
      optional={optional}
      className={className}
    >
      <span className={styles.selectField}>
        <select
          id={selectId}
          className={clsx(fieldStyles.fieldControl, styles.selectFieldControl)}
          aria-invalid={error ? true : undefined}
          aria-describedby={fieldDescriptionIds(selectId, hint, error)}
          {...selectProps}
        >
          {placeholder !== undefined && <option value="">{placeholder}</option>}
          {options.map((option) => (
            <option key={option.value} value={option.value} disabled={option.disabled}>
              {option.label}
            </option>
          ))}
        </select>
        <Icon icon={ChevronDown} size="sm" className={styles.selectFieldChevron} />
      </span>
    </Field>
  );
}
