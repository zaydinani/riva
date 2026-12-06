import type { ReactNode } from 'react';
import styles from './VisuallyHidden.module.scss';

type VisuallyHiddenProps = {
  as?: 'span' | 'p' | 'h2' | 'h3';
  children: ReactNode;
  id?: string;
};

/** Text for screen readers only (e.g. a heading for a section that shows none). */
export function VisuallyHidden({ as: Element = 'span', children, id }: VisuallyHiddenProps) {
  return (
    <Element className={styles.visuallyHidden} id={id}>
      {children}
    </Element>
  );
}
