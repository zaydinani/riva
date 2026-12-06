import clsx from 'clsx';
import type { CSSProperties } from 'react';
import styles from './Skeleton.module.scss';

const ratios = { '4:3': '4 / 3', '3:2': '3 / 2', '16:9': '16 / 9', '1:1': '1 / 1' } as const;

type SkeletonProps = {
  /** Image-shaped block at a brand ratio. */
  ratio?: keyof typeof ratios;
  /** Number of text lines (the last one is shorter). */
  lines?: number;
  /** Any CSS length, e.g. "12rem" or "60%". */
  width?: string;
  height?: string;
  className?: string;
};

/**
 * Grey placeholder while content loads. Hidden from screen readers: the region that loads
 * announces itself with `aria-busy` instead.
 */
export function Skeleton({ ratio, lines, width, height, className }: SkeletonProps) {
  if (lines !== undefined) {
    return (
      <span className={clsx(styles.skeletonLines, className)} aria-hidden="true">
        {Array.from({ length: lines }, (_, index) => (
          <span key={index} className={clsx(styles.skeleton, styles.skeletonLine)} />
        ))}
      </span>
    );
  }
  const style: CSSProperties = {
    inlineSize: width,
    blockSize: height,
    aspectRatio: ratio ? ratios[ratio] : undefined,
  };
  return (
    <span
      className={clsx(styles.skeleton, styles.skeletonBlock, className)}
      style={style}
      aria-hidden="true"
    />
  );
}
