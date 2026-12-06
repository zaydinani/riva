import clsx from 'clsx';
import type { ReactNode } from 'react';
import styles from './Heading.module.scss';

const sizeClass = {
  '5xl': styles.heading5xl,
  '4xl': styles.heading4xl,
  '3xl': styles.heading3xl,
  '2xl': styles.heading2xl,
  xl: styles.headingXl,
} as const;

export type HeadingSize = keyof typeof sizeClass;

type HeadingProps = {
  as: 'h1' | 'h2' | 'h3' | 'h4' | 'p';
  size?: HeadingSize;
  /** `inverse` = white text on Midnight bands (the keyword stays white, in italic). */
  tone?: 'default' | 'inverse';
  /**
   * Usually `t.rich('key', { em: emphasis })`, so the one italic keyword is marked in the
   * translation: "Homes across <em>Morocco</em>".
   */
  children: ReactNode;
  className?: string;
  id?: string;
};

/** Serif heading. The `<em>` inside it is the brand's italic Midnight keyword. */
export function Heading({
  as: Element,
  size = '3xl',
  tone = 'default',
  children,
  className,
  id,
}: HeadingProps) {
  return (
    <Element
      id={id}
      className={clsx(
        styles.heading,
        sizeClass[size],
        tone === 'inverse' && styles.headingInverse,
        className,
      )}
    >
      {children}
    </Element>
  );
}

/** Rich-text tag for translations: `t.rich('title', { em: emphasis })`. */
export const emphasis = (chunks: ReactNode) => <em>{chunks}</em>;
