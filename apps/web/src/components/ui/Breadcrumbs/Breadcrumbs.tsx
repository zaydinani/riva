import clsx from 'clsx';
import { Link } from '@/i18n/navigation';
import styles from './Breadcrumbs.module.scss';

export type Crumb = { label: string; href?: string };

type BreadcrumbsProps = {
  /** Name of the navigation landmark (translated "Breadcrumb"). */
  label: string;
  /** From home to the current page; the last item is the current page. */
  items: Crumb[];
  className?: string;
};

/** Where the page sits in the site. The current page is text, not a link. */
export function Breadcrumbs({ label, items, className }: BreadcrumbsProps) {
  return (
    <nav aria-label={label} className={clsx(styles.breadcrumbs, className)}>
      <ol className={styles.breadcrumbsList}>
        {items.map((item, index) => {
          const isCurrent = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className={styles.breadcrumbsItem}>
              {isCurrent || item.href === undefined ? (
                <span aria-current={isCurrent ? 'page' : undefined}>{item.label}</span>
              ) : (
                <Link href={item.href} className={styles.breadcrumbsLink}>
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
