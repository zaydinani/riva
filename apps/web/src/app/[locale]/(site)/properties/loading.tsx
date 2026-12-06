import { getTranslations } from 'next-intl/server';
import { Skeleton } from '@/components/ui/Skeleton';
import { VisuallyHidden } from '@/components/ui/VisuallyHidden';
import styles from './loading.module.scss';

/** While the homes load: the page's shape in grey. */
export default async function PropertiesLoading() {
  const t = await getTranslations('properties');
  return (
    <div className={styles.propertiesLoading} aria-busy="true">
      <VisuallyHidden>{t('loading')}</VisuallyHidden>
      <Skeleton lines={2} width="60%" />
      <ul className={styles.propertiesLoadingGrid}>
        {Array.from({ length: 4 }, (_, index) => (
          <li key={index}>
            <Skeleton ratio="3:2" />
            <Skeleton lines={3} />
          </li>
        ))}
      </ul>
    </div>
  );
}
