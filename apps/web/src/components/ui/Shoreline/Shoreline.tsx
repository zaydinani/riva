import clsx from 'clsx';
import { useId } from 'react';
import { brand } from '@/brand.config';
import styles from './Shoreline.module.scss';

const variantClass = {
  full: styles.shorelineFull,
  wide: styles.shorelineWide,
  divider: styles.shorelineDivider,
  flat: styles.shorelineFlat,
  broken: styles.shorelineBroken,
} as const;

export type ShorelineVariant = keyof typeof variantClass;

type ShorelineProps = {
  /**
   * `full` the motif at its full height · `wide` long and low, across the page (footer, hero
   * edge) · `divider` short piece between sections · `flat` the wave only
   * (no results) · `broken` stops mid-stroke (404).
   */
  variant?: ShorelineVariant;
  tone?: 'accent' | 'inverse';
  /** Draws itself in once on load (from the reading side). Off with reduced motion. */
  animate?: boolean;
  /** Shows the faint second wave under the full line. */
  echo?: boolean;
  className?: string;
};

/** The signature motif: one 1.5px Midnight stroke. Decorative, hidden from screen readers. */
export function Shoreline({
  variant = 'full',
  tone = 'accent',
  animate = false,
  echo = false,
  className,
}: ShorelineProps) {
  const { shoreline, logoLine } = brand.identity;
  const maskId = `shoreline-${useId().replace(/[^a-zA-Z0-9-]/g, '')}`;

  const { viewBox, path } =
    variant === 'divider'
      ? logoLine
      : variant === 'wide'
        ? shoreline.wide
        : {
            viewBox: shoreline.viewBox,
            path: variant === 'flat' ? shoreline.flatPath : shoreline.path,
          };

  return (
    <svg
      className={clsx(
        styles.shoreline,
        variantClass[variant],
        tone === 'inverse' && styles.shorelineInverse,
        animate && styles.shorelineIsAnimated,
        className,
      )}
      viewBox={viewBox}
      aria-hidden="true"
      focusable="false"
      data-variant={variant}
    >
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse">
          {/* The reveal grows with `transform` only; `broken` keeps the first 60 %. */}
          <rect
            className={styles.shorelineReveal}
            x="0"
            y="0"
            width={variant === 'broken' ? '60%' : '100%'}
            height="100%"
            fill="white"
          />
        </mask>
      </defs>
      {echo && variant === 'full' && (
        <path className={styles.shorelineEcho} d={shoreline.echoPath} />
      )}
      <path className={styles.shorelinePath} d={path} mask={`url(#${maskId})`} />
    </svg>
  );
}
