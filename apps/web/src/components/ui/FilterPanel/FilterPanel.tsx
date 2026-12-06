'use client';

import clsx from 'clsx';
import { SlidersHorizontal, X } from 'lucide-react';
import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { Icon } from '../Icon';
import styles from './FilterPanel.module.scss';

/** Same breakpoint as `mq(lg)`: from here the panel is a column beside the results. */
const desktopQuery = '(min-width: 64rem)';
const focusable =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea, [tabindex]:not([tabindex="-1"])';

type FilterPanelProps = {
  title: string;
  /** Label of the button that opens the panel on phones and tablets. */
  openLabel: string;
  closeLabel: string;
  /** Active filters, shown as a badge next to the title and on the open button. */
  count?: number;
  /** Shown at the end of the header ("Clear all"). */
  headerAction?: ReactNode;
  children: ReactNode;
  className?: string;
};

/**
 * Filters in a side column on large screens, and in a sheet from the bottom on phones and
 * tablets (opened by a "Filters" button). The open sheet is a modal dialog: focus stays inside,
 * Escape and the close button shut it, and focus goes back to the button. Any element inside
 * with `data-close-panel` (the "Show N homes" button) closes it too.
 */
export function FilterPanel({
  title,
  openLabel,
  closeLabel,
  count = 0,
  headerAction,
  children,
  className,
}: FilterPanelProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    openerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== 'Tab' || !panelRef.current) return;
      const items = [...panelRef.current.querySelectorAll<HTMLElement>(focusable)].filter(
        (item) => item.offsetParent !== null,
      );
      const firstItem = items[0];
      const lastItem = items.at(-1);
      if (!firstItem || !lastItem) return;
      if (event.shiftKey && document.activeElement === firstItem) {
        event.preventDefault();
        lastItem.focus();
      } else if (!event.shiftKey && document.activeElement === lastItem) {
        event.preventDefault();
        firstItem.focus();
      }
    };
    const desktop = window.matchMedia(desktopQuery);
    const onResize = () => desktop.matches && setOpen(false);

    document.addEventListener('keydown', onKey);
    desktop.addEventListener('change', onResize);
    return () => {
      root.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKey);
      desktop.removeEventListener('change', onResize);
    };
  }, [open, close]);

  return (
    <div className={clsx(styles.filterPanel, className)}>
      <button
        ref={openerRef}
        type="button"
        className={styles.filterPanelOpener}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(true)}
      >
        <Icon icon={SlidersHorizontal} />
        {openLabel}
        {count > 0 && <span className={styles.filterPanelBadge}>{count}</span>}
      </button>

      {open && <div className={styles.filterPanelBackdrop} aria-hidden="true" onClick={close} />}

      <div
        ref={panelRef}
        id={panelId}
        className={clsx(styles.filterPanelSheet, open && styles.filterPanelSheetIsOpen)}
        role={open ? 'dialog' : undefined}
        aria-modal={open || undefined}
        aria-labelledby={titleId}
        onClick={(event) => {
          if ((event.target as HTMLElement).closest('[data-close-panel]')) setOpen(false);
        }}
      >
        <div className={styles.filterPanelHead}>
          <p id={titleId} className={styles.filterPanelTitle}>
            <Icon icon={SlidersHorizontal} />
            {title}
            {count > 0 && <span className={styles.filterPanelBadge}>{count}</span>}
          </p>
          <div className={styles.filterPanelHeadEnd}>
            {headerAction}
            <button
              ref={closeRef}
              type="button"
              className={styles.filterPanelClose}
              aria-label={closeLabel}
              onClick={close}
            >
              <Icon icon={X} />
            </button>
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}
