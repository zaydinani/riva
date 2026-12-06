import clsx from 'clsx';
import { CircleAlert } from 'lucide-react';
import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { Icon } from '@/components/ui/Icon';
import styles from './Field.module.scss';

/** Ids of the hint and error texts, for the control's aria-describedby. */
export function fieldDescriptionIds(id: string, hint?: ReactNode, error?: ReactNode) {
  const ids = [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean);
  return ids.length > 0 ? ids.join(' ') : undefined;
}

type FieldProps = {
  /** Id of the control inside; the label points at it. */
  id: string;
  label: ReactNode;
  hint?: ReactNode;
  /** Error message; shown under the control, read with it by screen readers. */
  error?: ReactNode;
  /** Adds "(optional)" after the label. Required fields carry no mark. */
  optional?: boolean;
  children: ReactNode;
  className?: string;
};

/** Label, hint, control and error message in the brand's form layout. */
export function Field({ id, label, hint, error, optional, children, className }: FieldProps) {
  const t = useTranslations('common');
  return (
    <div className={clsx(styles.field, error && styles.fieldHasError, className)}>
      <label className={styles.fieldLabel} htmlFor={id}>
        {label}
        {optional && <span className={styles.fieldOptional}> ({t('optional')})</span>}
      </label>
      {hint && (
        <p className={styles.fieldHint} id={`${id}-hint`}>
          {hint}
        </p>
      )}
      {children}
      {error && <FieldError id={`${id}-error`}>{error}</FieldError>}
    </div>
  );
}

/** Error line with an icon (also used by checkbox and radio groups). */
export function FieldError({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p className={styles.fieldError} id={id}>
      <Icon icon={CircleAlert} size="sm" />
      <span>{children}</span>
    </p>
  );
}
