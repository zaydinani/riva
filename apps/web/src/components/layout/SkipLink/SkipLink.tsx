import { useTranslations } from 'next-intl';
import styles from './SkipLink.module.scss';

type SkipLinkProps = {
  /** Id of the element to jump to (the layout's <main>). */
  targetId?: string;
};

/** First focusable element of every page: hidden until focused, then jumps past the header. */
export function SkipLink({ targetId = 'main' }: SkipLinkProps) {
  const t = useTranslations('layout');
  return (
    <a className={styles.skipLink} href={`#${targetId}`}>
      {t('skipToContent')}
    </a>
  );
}
