import clsx from 'clsx';
import type { ReactNode } from 'react';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading, type HeadingSize } from '@/components/ui/Heading';
import styles from './SectionIntro.module.scss';

type SectionIntroProps = {
  eyebrow: string;
  /** Usually `t.rich('title', { em: emphasis })`. */
  title: ReactNode;
  /** Id of the heading, for the section's `aria-labelledby`. */
  titleId: string;
  /** Short text under the heading. */
  text?: ReactNode;
  /** Link(s) after the text ("Meet the team →"). */
  action?: ReactNode;
  size?: HeadingSize;
  tone?: 'default' | 'inverse';
  className?: string;
};

/** Section opening used across the site: dashed eyebrow, serif H2 with one italic word, text. */
export function SectionIntro({
  eyebrow,
  title,
  titleId,
  text,
  action,
  size = '3xl',
  tone = 'default',
  className,
}: SectionIntroProps) {
  return (
    <div
      className={clsx(
        styles.sectionIntro,
        tone === 'inverse' && styles.sectionIntroInverse,
        className,
      )}
    >
      <Eyebrow dash tone={tone}>
        {eyebrow}
      </Eyebrow>
      <Heading as="h2" size={size} tone={tone} id={titleId}>
        {title}
      </Heading>
      {text && <p className={styles.sectionIntroText}>{text}</p>}
      {action && <div className={styles.sectionIntroAction}>{action}</div>}
    </div>
  );
}
