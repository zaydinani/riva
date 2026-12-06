import clsx from 'clsx';
import type { ReactNode } from 'react';
import { Heading } from '../Heading';
import { Shoreline } from '../Shoreline';
import styles from './EmptyState.module.scss';

type EmptyStateProps = {
  /** Heading text, with its italic keyword (`t.rich(..., { em: emphasis })`). */
  title: ReactNode;
  text?: ReactNode;
  /** Usually a Button ("Find me a home"). */
  action?: ReactNode;
  headingLevel?: 'h2' | 'h3';
  className?: string;
};

/** Nothing to show: the flat shoreline, a short explanation and one way forward. */
export function EmptyState({
  title,
  text,
  action,
  headingLevel = 'h2',
  className,
}: EmptyStateProps) {
  return (
    <div className={clsx(styles.emptyState, className)}>
      <Shoreline variant="flat" className={styles.emptyStateLine} />
      <Heading as={headingLevel} size="2xl">
        {title}
      </Heading>
      {text && <p className={styles.emptyStateText}>{text}</p>}
      {action && <div className={styles.emptyStateAction}>{action}</div>}
    </div>
  );
}
