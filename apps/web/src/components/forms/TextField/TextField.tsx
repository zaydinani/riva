import clsx from 'clsx';
import { useId, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import fieldStyles from '../Field/Field.module.scss';
import { Field, fieldDescriptionIds } from '../Field';
import styles from './TextField.module.scss';

type TextFieldProps = Omit<ComponentPropsWithoutRef<'input'>, 'children'> & {
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  optional?: boolean;
};

/** One-line text input with label, hint and error. Pass any native input prop. */
export function TextField({
  label,
  hint,
  error,
  optional,
  id,
  className,
  type = 'text',
  ...inputProps
}: TextFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  return (
    <Field
      id={inputId}
      label={label}
      hint={hint}
      error={error}
      optional={optional}
      className={className}
    >
      <input
        id={inputId}
        type={type}
        className={clsx(fieldStyles.fieldControl, styles.textFieldInput)}
        aria-invalid={error ? true : undefined}
        aria-describedby={fieldDescriptionIds(inputId, hint, error)}
        {...inputProps}
      />
    </Field>
  );
}
