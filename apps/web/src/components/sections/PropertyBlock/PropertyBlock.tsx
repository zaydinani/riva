import clsx from 'clsx';
import type { ReactNode } from 'react';
import { Heading } from '@/components/ui/Heading';
import styles from './PropertyBlock.module.scss';

type PropertyBlockProps = {
  /** Id of the heading (the section is labelled by it). */
  titleId: string;
  /** Usually `t.rich('title', { em: emphasis })`. */
  title: ReactNode;
  /** Shown at the end of the heading row ("Clear dates", a hint). */
  aside?: ReactNode;
  /** Anchor for links to this part of the page (`#plans`, `#dates`). */
  id?: string;
  children: ReactNode;
  className?: string;
};

/** One part of a home's page (About, Features, Location…): serif H2 then its content. */
export function PropertyBlock({
  titleId,
  title,
  aside,
  id,
  children,
  className,
}: PropertyBlockProps) {
  return (
    <section id={id} aria-labelledby={titleId} className={clsx(styles.propertyBlock, className)}>
      <div className={styles.propertyBlockHead}>
        <Heading as="h2" size="2xl" id={titleId} className={styles.propertyBlockTitle}>
          {title}
        </Heading>
        {aside}
      </div>
      {children}
    </section>
  );
}
