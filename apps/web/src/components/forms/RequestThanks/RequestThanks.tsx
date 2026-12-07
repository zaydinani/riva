import { useEffect, useRef, type ReactNode } from 'react';
import styles from './RequestThanks.module.scss';

type RequestThanksProps = {
  title: string;
  text: string;
  /** "What happens next" and its steps, in order. */
  nextTitle: string;
  steps: readonly string[];
  /** Buttons under the steps (WhatsApp, a link onward). */
  actions: ReactNode;
};

/**
 * Shown in place of a form once it is sent. It takes the focus so screen readers hear the
 * thank-you, and says what happens next.
 */
export function RequestThanks({ title, text, nextTitle, steps, actions }: RequestThanksProps) {
  const titleRef = useRef<HTMLHeadingElement>(null);

  // The form it replaces had the focus: move it here, once.
  useEffect(() => {
    titleRef.current?.focus();
  }, []);

  return (
    <div className={styles.requestThanks} role="status">
      <h2 ref={titleRef} tabIndex={-1} className={styles.requestThanksTitle}>
        {title}
      </h2>
      <p>{text}</p>
      <h3 className={styles.requestThanksNext}>{nextTitle}</h3>
      <ol className={styles.requestThanksSteps}>
        {steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <div className={styles.requestThanksActions}>{actions}</div>
    </div>
  );
}
