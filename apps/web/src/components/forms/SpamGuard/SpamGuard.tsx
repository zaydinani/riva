'use client';

import { useEffect, useRef } from 'react';
import styles from './SpamGuard.module.scss';

type SpamGuardProps = {
  /** Label of the hidden field (bots read it; people never see it). */
  label: string;
};

/**
 * The two anti-bot fields of every form: a `website` field people never see (bots fill it), and
 * the time the form was shown (`startedAt`, written after mount so the server HTML holds no time).
 */
export function SpamGuard({ label }: SpamGuardProps) {
  const startedAtRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (startedAtRef.current) startedAtRef.current.value = String(Date.now());
  }, []);

  return (
    <>
      <div className={styles.spamGuard} aria-hidden="true">
        <label>
          {label}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <input ref={startedAtRef} type="hidden" name="startedAt" defaultValue="" />
    </>
  );
}
