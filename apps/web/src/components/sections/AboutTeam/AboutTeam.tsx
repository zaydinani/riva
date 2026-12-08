import { useTranslations } from 'next-intl';
import { emphasis } from '@/components/ui/Heading';
import type { Advisor } from '@/lib/data/schemas';
import { SectionIntro } from '../SectionIntro';
import { TeamCard } from '../TeamCard';
import styles from './AboutTeam.module.scss';

type AboutTeamProps = {
  /** Section id the "Meet the team" links point to. */
  id: string;
  advisors: readonly Advisor[];
  /** Builds the WhatsApp link for a message already written. */
  whatsappHref: (message: string) => string;
};

/** "Four people who know the street": one card per advisor. */
export function AboutTeam({ id, advisors, whatsappHref }: AboutTeamProps) {
  const t = useTranslations('aboutPage.team');
  return (
    <section id={id} className={styles.aboutTeam} aria-labelledby="about-team-title">
      <div className={styles.aboutTeamInner}>
        <SectionIntro
          eyebrow={t('eyebrow')}
          title={t.rich('title', { em: emphasis })}
          titleId="about-team-title"
          text={t('text')}
        />
        <ul className={styles.aboutTeamList}>
          {advisors.map((advisor) => (
            <li key={advisor.name}>
              <TeamCard
                advisor={advisor}
                whatsappHref={whatsappHref(t('whatsappMessage', { name: advisor.name }))}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
