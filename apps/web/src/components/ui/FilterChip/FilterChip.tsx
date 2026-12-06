import clsx from 'clsx';
import { X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { Link } from '@/i18n/navigation';
import { Icon } from '../Icon';
import styles from './FilterChip.module.scss';

type FilterChipProps = {
  children: ReactNode;
  selected: boolean;
  /** Link to the filtered URL; otherwise a toggle button using `onClick`. */
  href?: string;
  onClick?: () => void;
  icon?: ReactNode;
  className?: string;
};

/** Toggle for one filter value (city, property type, bedrooms). */
export function FilterChip({
  children,
  selected,
  href,
  onClick,
  icon,
  className,
}: FilterChipProps) {
  const classes = clsx(styles.filterChip, selected && styles.filterChipIsSelected, className);
  if (href !== undefined) {
    return (
      <Link href={href} className={classes} aria-current={selected ? 'true' : undefined}>
        {icon}
        {children}
      </Link>
    );
  }
  return (
    <button type="button" className={classes} aria-pressed={selected} onClick={onClick}>
      {icon}
      {children}
    </button>
  );
}

type RemovableChipProps = {
  /** The filter as shown ("Villa", "3+ bedrooms"). */
  label: string;
  /** Link to the same results without this filter (keeps the scroll position). */
  href?: string;
  /** Otherwise a button calling this. */
  onRemove?: () => void;
  className?: string;
};

/** An active filter that removes itself when clicked ("Villa ×"). */
export function RemovableChip({ label, href, onRemove, className }: RemovableChipProps) {
  const t = useTranslations('common');
  if (href !== undefined) {
    return (
      <Link
        href={href}
        scroll={false}
        className={clsx(styles.removableChip, className)}
        aria-label={t('removeFilter', { label })}
      >
        {label}
        <Icon icon={X} size="sm" />
      </Link>
    );
  }
  return (
    <button
      type="button"
      className={clsx(styles.removableChip, className)}
      aria-label={t('removeFilter', { label })}
      onClick={onRemove}
    >
      {label}
      <Icon icon={X} size="sm" />
    </button>
  );
}
