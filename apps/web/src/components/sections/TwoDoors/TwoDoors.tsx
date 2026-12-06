import clsx from 'clsx';
import { ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading, emphasis } from '@/components/ui/Heading';
import { Icon } from '@/components/ui/Icon';
import styles from './TwoDoors.module.scss';

const doors = [
  { key: 'find', href: '/find-a-home', dark: true },
  { key: 'owners', href: '/list-your-property', dark: false },
] as const;

/** Two halves: "Find me a home" (Midnight) and "List your property" (soft grey). */
export function TwoDoors() {
  const t = useTranslations('home.doors');

  return (
    <section className={styles.twoDoors} aria-label={t('label')}>
      {doors.map((door) => (
        <div
          key={door.key}
          className={clsx(
            styles.twoDoorsHalf,
            door.dark ? styles.twoDoorsDark : styles.twoDoorsLight,
          )}
        >
          <Eyebrow dash tone={door.dark ? 'inverse' : 'default'}>
            {t(`${door.key}.eyebrow`)}
          </Eyebrow>
          <Heading
            as="h2"
            size="3xl"
            tone={door.dark ? 'inverse' : 'default'}
            className={styles.twoDoorsTitle}
          >
            {t.rich(`${door.key}.title`, { em: emphasis })}
          </Heading>
          <p className={styles.twoDoorsText}>{t(`${door.key}.text`)}</p>
          <Button
            href={door.href}
            variant={door.dark ? 'inverse' : 'outline'}
            iconEnd={<Icon icon={ArrowRight} size="sm" mirrorInRtl />}
            className={styles.twoDoorsButton}
          >
            {t(`${door.key}.cta`)}
          </Button>
        </div>
      ))}
    </section>
  );
}
