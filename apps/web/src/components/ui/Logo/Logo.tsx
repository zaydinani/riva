import clsx from 'clsx';
import { brand } from '@/brand.config';
import styles from './Logo.module.scss';

type LogoProps = {
  /** `inverse` = white, for the hero and dark bands. */
  tone?: 'default' | 'inverse';
  className?: string;
};

/** RIVA wordmark with the short shoreline stroke beneath it. Wrap it in a link where needed. */
export function Logo({ tone = 'default', className }: LogoProps) {
  const { name, wordmark, logoLine } = brand.identity;
  return (
    <span className={clsx(styles.logo, tone === 'inverse' && styles.logoInverse, className)}>
      <span className={styles.logoWordmark} aria-hidden="true">
        {wordmark}
      </span>
      <svg
        className={styles.logoLine}
        viewBox={logoLine.viewBox}
        width={logoLine.width}
        height={logoLine.height}
        aria-hidden="true"
        focusable="false"
      >
        <path d={logoLine.path} />
      </svg>
      <span className={styles.logoName}>{name}</span>
    </span>
  );
}
