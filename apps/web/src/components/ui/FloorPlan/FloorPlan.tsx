import clsx from 'clsx';
import type { FloorPlanLayout } from '@/lib/floorPlan/layout';
import styles from './FloorPlan.module.scss';

type FloorPlanProps = {
  /** What the drawing shows, read by screen readers ("Floor plan: Ground floor"). */
  label: string;
  /** The level's drawing, from `floorPlanFor(home, level)`: each home has its own. */
  plan: FloorPlanLayout;
  className?: string;
};

/** Line drawing of one level of a home: walls, doors, furniture, open-air parts dashed. */
export function FloorPlan({ label, plan, className }: FloorPlanProps) {
  return (
    <svg
      className={clsx(styles.floorPlan, className)}
      viewBox={`0 0 ${plan.width} ${plan.height}`}
      role="img"
      aria-label={label}
      focusable="false"
    >
      <path d={plan.walls} />
      <path d={plan.fixtures} className={styles.floorPlanDetail} />
      {plan.open && <path d={plan.open} className={styles.floorPlanOpen} />}
    </svg>
  );
}
