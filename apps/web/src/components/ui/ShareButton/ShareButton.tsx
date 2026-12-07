'use client';

import clsx from 'clsx';
import { Share2 } from 'lucide-react';
import { useRef, useState } from 'react';
import { Icon } from '../Icon';
import styles from './ShareButton.module.scss';

type ShareButtonProps = {
  /** Visible label ("Share"). */
  label: string;
  /** Accessible name ("Share this home"). */
  ariaLabel: string;
  /** Title passed to the share sheet. */
  title: string;
  /** Said after the link was copied ("Link copied"). */
  copiedLabel: string;
  /** Said when nothing worked ("Copy the link from the address bar"). */
  failedLabel: string;
  className?: string;
};

/** How long the "Link copied" line stays, in ms. */
const messageMs = 4000;

/**
 * Shares the current page. On touch screens it opens the phone's share sheet; elsewhere it copies
 * the link and says so (announced to screen readers).
 */
export function ShareButton({
  label,
  ariaLabel,
  title,
  copiedLabel,
  failedLabel,
  className,
}: ShareButtonProps) {
  const [message, setMessage] = useState('');
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const say = (text: string) => {
    setMessage(text);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(''), messageMs);
  };

  const share = async () => {
    const url = window.location.href;
    const touch = window.matchMedia?.('(pointer: coarse)').matches;
    if (touch && typeof navigator.share === 'function') {
      try {
        await navigator.share({ title, url });
        return;
      } catch (error) {
        // Closing the sheet is a choice, not a failure.
        if (error instanceof DOMException && error.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      say(copiedLabel);
    } catch {
      say(failedLabel);
    }
  };

  return (
    <div className={clsx(styles.shareButton, className)}>
      <button
        type="button"
        className={styles.shareButtonControl}
        aria-label={ariaLabel}
        onClick={share}
      >
        <Icon icon={Share2} size="sm" />
        <span aria-hidden="true">{label}</span>
      </button>
      <span className={styles.shareButtonMessage} role="status">
        {message}
      </span>
    </div>
  );
}
