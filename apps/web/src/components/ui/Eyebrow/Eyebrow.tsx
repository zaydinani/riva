import clsx from 'clsx';
import type { ReactNode } from 'react';
import styles from './Eyebrow.module.scss';

type EyebrowProps = {
  /** Short line before the text (section intros). */
  dash?: boolean;
  tone?: 'default' | 'inverse';
  as?: 'p' | 'span';
  children: ReactNode;
  className?: string;
};

/** Small uppercase label above a heading. */
export function Eyebrow({
  dash = false,
  tone = 'default',
  as: Element = 'p',
  children,
  className,
}: EyebrowProps) {
  return (
    <Element
      className={clsx(
        styles.eyebrow,
        dash && styles.eyebrowHasDash,
        tone === 'inverse' && styles.eyebrowInverse,
        className,
      )}
    >
      {children}
    </Element>
  );
}
