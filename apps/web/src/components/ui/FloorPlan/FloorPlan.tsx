import clsx from 'clsx';
import styles from './FloorPlan.module.scss';

type FloorPlanProps = {
  /** What the drawing shows, read by screen readers ("Floor plan: Ground floor"). */
  label: string;
  className?: string;
};

/**
 * Line drawing of a floor plan. One generic drawing for now: the agency's own plans (SVG or
 * image) replace it per listing later.
 */
export function FloorPlan({ label, className }: FloorPlanProps) {
  return (
    <svg
      className={clsx(styles.floorPlan, className)}
      viewBox="0 0 200 260"
      role="img"
      aria-label={label}
      focusable="false"
    >
      <rect x="8" y="8" width="184" height="244" />
      <path d="M8 112 H86 M110 112 H124 M124 8 V60 M124 84 V176 H192 M64 112 V196 M64 220 V252 M124 200 V252" />
      <g className={styles.floorPlanDetail}>
        <path d="M140 190 H180 M140 198 H180 M140 206 H180 M140 214 H180 M140 222 H180 M140 230 H180" />
        <rect x="24" y="24" width="48" height="34" />
        <rect x="138" y="24" width="40" height="56" />
        <circle cx="94" cy="178" r="10" />
      </g>
    </svg>
  );
}
