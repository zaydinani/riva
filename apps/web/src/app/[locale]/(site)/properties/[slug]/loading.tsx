import { getTranslations } from 'next-intl/server';
import { Skeleton } from '@/components/ui/Skeleton';
import { VisuallyHidden } from '@/components/ui/VisuallyHidden';
import styles from './loading.module.scss';

/** While a home's page loads: the gallery, title and facts in grey. */
export default async function PropertyLoading() {
  const t = await getTranslations('common');
  return (
    <div className={styles.propertyLoading} aria-busy="true">
      <VisuallyHidden>{t('loading')}</VisuallyHidden>
      <Skeleton ratio="16:9" />
      <Skeleton lines={2} width="60%" />
      <Skeleton lines={3} />
    </div>
  );
}
