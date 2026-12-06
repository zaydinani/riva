import clsx from 'clsx';
import type { ReactNode } from 'react';
import styles from './Tag.module.scss';

const toneClass = {
  accent: styles.tagAccent,
  offer: styles.tagOffer,
  closed: styles.tagClosed,
  muted: styles.tagMuted,
  inverse: styles.tagInverse,
} as const;

export type TagTone = keyof typeof toneClass;

type TagProps = {
  tone?: TagTone;
  /** Filled with the tone colour instead of a 1px outline (e.g. "Sold" over a photo). */
  solid?: boolean;
  children: ReactNode;
  className?: string;
};

/** Small uppercase label with a 1px border: no pills, sharp corners. */
export function Tag({ tone = 'accent', solid = false, children, className }: TagProps) {
  return (
    <span
      className={clsx(styles.tag, toneClass[tone], solid && styles.tagIsSolid, className)}
      data-tone={tone}
    >
      {children}
    </span>
  );
}
