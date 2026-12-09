import {
  CalendarCheck,
  CircleCheck,
  ClipboardList,
  DoorOpen,
  FileSearch,
  KeyRound,
  MessageCircle,
  type LucideIcon,
} from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/Button';
import { emphasis } from '@/components/ui/Heading';
import { Icon } from '@/components/ui/Icon';
import { Tabs } from '@/components/ui/Tabs';
import { SectionIntro } from '../SectionIntro';
import styles from './AboutProcess.module.scss';

const stepKeys = ['one', 'two', 'three', 'four'] as const;

/** One icon per step, per offer. */
const icons: Record<'buy' | 'rent' | 'stay', readonly LucideIcon[]> = {
  buy: [MessageCircle, CalendarCheck, FileSearch, KeyRound],
  rent: [MessageCircle, CalendarCheck, ClipboardList, KeyRound],
  stay: [CalendarCheck, CircleCheck, DoorOpen, MessageCircle],
};

type AboutProcessProps = {
  /** Section id the footer's "How we work" link points to. */
  id: string;
  /** WhatsApp link with the message already written. */
  whatsappHref: string;
};

/** "Four steps, one advisor": Buying / Renting / Short stay tabs, four steps each, an advisor bar. */
export function AboutProcess({ id, whatsappHref }: AboutProcessProps) {
  const t = useTranslations('aboutPage.process');

  const items = (['buy', 'rent', 'stay'] as const).map((mode) => ({
    id: mode,
    label: t(`tabs.${mode}`),
    content: (
      <ol className={styles.aboutProcessSteps}>
        {stepKeys.map((step, index) => (
          <li key={step} className={styles.aboutProcessStep}>
            <span className={styles.aboutProcessIcon}>
              <Icon icon={icons[mode][index]!} size="lg" />
            </span>
            <span className={styles.aboutProcessNumber} aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className={styles.aboutProcessTitle}>{t(`steps.${mode}.${step}.title`)}</h3>
            <p className={styles.aboutProcessText}>{t(`steps.${mode}.${step}.text`)}</p>
          </li>
        ))}
      </ol>
    ),
  }));

  return (
    <section id={id} className={styles.aboutProcess} aria-labelledby="about-process-title">
      <div className={styles.aboutProcessInner}>
        <SectionIntro
          eyebrow={t('eyebrow')}
          title={t.rich('title', { em: emphasis })}
          titleId="about-process-title"
        />
        <Tabs label={t('tabsLabel')} items={items} />
        <div className={styles.aboutProcessAdvisor}>
          <p className={styles.aboutProcessAdvisorText}>{t('advisor')}</p>
          <Button href={whatsappHref} iconStart={<Icon icon={MessageCircle} />}>
            {t('cta')}
          </Button>
        </div>
      </div>
    </section>
  );
}
