import { useId } from 'react';
import fieldStyles from '../Field/Field.module.scss';
import { FieldError } from '../Field';
import styles from './ContactFields.module.scss';

type ContactFieldsProps = {
  labels: { name: string; phone: string };
  /** Error messages, already translated. */
  errors?: { name?: string; phone?: string };
  /** Values sent back by the server after a refusal. */
  values?: { name?: string; phone?: string };
  /** Changes when the server answers, so the fields reset to the values sent back. */
  version?: string;
};

/**
 * Name and phone, as in the design: the label is the placeholder on screen and a real (hidden)
 * label for screen readers. Errors show under each field.
 */
export function ContactFields({ labels, errors = {}, values = {}, version }: ContactFieldsProps) {
  const id = useId();
  const fields = [
    { key: 'name', type: 'text', autoComplete: 'name', inputMode: undefined },
    { key: 'phone', type: 'tel', autoComplete: 'tel', inputMode: 'tel' },
  ] as const;

  return (
    <div className={styles.contactFields}>
      {fields.map(({ key, type, autoComplete, inputMode }) => {
        const inputId = `${id}-${key}`;
        const error = errors[key];
        return (
          <div key={key} className={styles.contactFieldsItem}>
            <label htmlFor={inputId} className={styles.contactFieldsLabel}>
              {labels[key]}
            </label>
            <input
              key={`${key}-${version}`}
              id={inputId}
              name={key}
              type={type}
              inputMode={inputMode}
              autoComplete={autoComplete}
              placeholder={labels[key]}
              defaultValue={values[key]}
              required
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? `${inputId}-error` : undefined}
              className={fieldStyles.fieldControl}
              dir={key === 'phone' ? 'ltr' : undefined}
            />
            {error && <FieldError id={`${inputId}-error`}>{error}</FieldError>}
          </div>
        );
      })}
    </div>
  );
}
