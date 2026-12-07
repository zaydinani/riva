import clsx from 'clsx';
import type { ReactNode } from 'react';
import { FieldError } from '../Field';
import styles from './HomeRequestForm.module.scss';

type ChoiceGroupProps = {
  id: string;
  legend: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  /**
   * `tiles` = icon tiles in one bordered grid, `features` = bordered chips 2 or 3 a row,
   * `chips` = wrapping row, `steps` = one row.
   */
  layout: 'tiles' | 'features' | 'chips' | 'steps';
  children: ReactNode;
};

const layoutClass = {
  tiles: styles.choiceGroupTiles,
  features: styles.choiceGroupFeatures,
  chips: styles.choiceGroupChips,
  steps: styles.choiceGroupSteps,
} as const;

/** A fieldset of choice tiles with its legend, hint and error (read with the group). */
export function ChoiceGroup({ id, legend, hint, error, layout, children }: ChoiceGroupProps) {
  const described = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ');
  return (
    <fieldset
      className={styles.choiceGroup}
      aria-describedby={described || undefined}
      data-invalid={error ? 'true' : undefined}
    >
      <legend className={styles.choiceGroupLegend}>{legend}</legend>
      {hint && (
        <p className={styles.choiceGroupHint} id={`${id}-hint`}>
          {hint}
        </p>
      )}
      <div className={clsx(styles.choiceGroupOptions, layoutClass[layout])}>{children}</div>
      {error && <FieldError id={`${id}-error`}>{error}</FieldError>}
    </fieldset>
  );
}
