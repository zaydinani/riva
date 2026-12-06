import clsx from 'clsx';
import { CircleAlert, CircleCheck, Info } from 'lucide-react';
import type { ReactNode } from 'react';
import { Icon } from '../Icon';
import styles from './Alert.module.scss';

const tones = {
  info: { icon: Info, className: styles.alertInfo, role: undefined },
  success: { icon: CircleCheck, className: styles.alertSuccess, role: 'status' },
  error: { icon: CircleAlert, className: styles.alertError, role: 'alert' },
} as const;

type AlertProps = {
  tone?: keyof typeof tones;
  title?: ReactNode;
  children: ReactNode;
  className?: string;
};

/**
 * A short message in the page. Errors interrupt screen readers (`role="alert"`), successes
 * are announced politely (`role="status"`), information is just read in order.
 */
export function Alert({ tone = 'info', title, children, className }: AlertProps) {
  const config = tones[tone];
  return (
    <div
      className={clsx(styles.alert, config.className, className)}
      role={config.role}
      data-tone={tone}
    >
      <Icon icon={config.icon} className={styles.alertIcon} />
      <div className={styles.alertBody}>
        {title && <p className={styles.alertTitle}>{title}</p>}
        <div>{children}</div>
      </div>
    </div>
  );
}
