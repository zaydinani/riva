import clsx from 'clsx';
import { Plus } from 'lucide-react';
import type { ReactNode } from 'react';
import { Icon } from '../Icon';
import styles from './Accordion.module.scss';

export type AccordionItem = { id: string; title: ReactNode; content: ReactNode };

type AccordionProps = {
  items: AccordionItem[];
  /** Only one item open at a time (native `name` on <details>). */
  exclusive?: boolean;
  /** Item open on first load. */
  defaultOpenId?: string;
  className?: string;
};

/**
 * Questions and answers built on <details>/<summary>: works without JavaScript, the answers
 * stay in the page for search engines and FAQ JSON-LD.
 */
export function Accordion({ items, exclusive = false, defaultOpenId, className }: AccordionProps) {
  const groupName = exclusive ? `accordion-${items.map((item) => item.id).join('-')}` : undefined;
  return (
    <div className={clsx(styles.accordion, className)}>
      {items.map((item) => (
        <details
          key={item.id}
          id={item.id}
          name={groupName}
          open={item.id === defaultOpenId || undefined}
          className={styles.accordionItem}
        >
          <summary className={styles.accordionSummary}>
            <span>{item.title}</span>
            <Icon icon={Plus} className={styles.accordionIcon} />
          </summary>
          <div className={styles.accordionContent}>{item.content}</div>
        </details>
      ))}
    </div>
  );
}
