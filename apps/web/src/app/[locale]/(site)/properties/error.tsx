'use client';

import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { emphasis } from '@/components/ui/Heading';
import styles from './loading.module.scss';

type PropertiesErrorProps = { error: Error & { digest?: string }; reset: () => void };

/** The homes could not be read: say so and offer to try again. */
export default function PropertiesError({ reset }: PropertiesErrorProps) {
  const t = useTranslations('properties.error');
  return (
    <div className={styles.propertiesLoading}>
      <EmptyState
        headingLevel="h2"
        title={t.rich('title', { em: emphasis })}
        text={t('text')}
        action={<Button onClick={reset}>{t('retry')}</Button>}
      />
    </div>
  );
}
