import clsx from 'clsx';
import { useId, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import fieldStyles from '../Field/Field.module.scss';
import { Field, fieldDescriptionIds } from '../Field';
import styles from './TextAreaField.module.scss';

type TextAreaFieldProps = Omit<ComponentPropsWithoutRef<'textarea'>, 'children'> & {
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  optional?: boolean;
};

/** Multi-line text with label, hint and error. */
export function TextAreaField({
  label,
  hint,
  error,
  optional,
  id,
  className,
  rows = 5,
  ...textareaProps
}: TextAreaFieldProps) {
  const generatedId = useId();
  const textareaId = id ?? generatedId;
  return (
    <Field
      id={textareaId}
      label={label}
      hint={hint}
      error={error}
      optional={optional}
      className={className}
    >
      <textarea
        id={textareaId}
        rows={rows}
        className={clsx(fieldStyles.fieldControl, styles.textArea)}
        aria-invalid={error ? true : undefined}
        aria-describedby={fieldDescriptionIds(textareaId, hint, error)}
        {...textareaProps}
      />
    </Field>
  );
}
