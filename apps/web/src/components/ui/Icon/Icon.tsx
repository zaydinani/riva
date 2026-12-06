import clsx from 'clsx';
import type { LucideIcon } from 'lucide-react';
import styles from './Icon.module.scss';

const sizes = { sm: 16, md: 20, lg: 24, xl: 40 } as const;

export type IconSize = keyof typeof sizes;

type IconProps = {
  icon: LucideIcon;
  size?: IconSize;
  /** Flip on /ar for icons that point along the reading direction (arrows, chevrons). */
  mirrorInRtl?: boolean;
  /** Give a label only when the icon is the only content; otherwise it is hidden. */
  label?: string;
  className?: string;
};

/** lucide-react icon with the brand's thin stroke. Decorative unless `label` is set. */
export function Icon({
  icon: Glyph,
  size = 'md',
  mirrorInRtl = false,
  label,
  className,
}: IconProps) {
  return (
    <Glyph
      className={clsx(styles.icon, mirrorInRtl && styles.iconMirrorInRtl, className)}
      size={sizes[size]}
      strokeWidth={1.5}
      absoluteStrokeWidth
      focusable="false"
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    />
  );
}
