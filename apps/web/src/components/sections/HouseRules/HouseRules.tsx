import {
  Baby,
  CigaretteOff,
  Clock,
  DoorOpen,
  PartyPopper,
  PawPrint,
  type LucideIcon,
} from 'lucide-react';
import { useTranslations } from 'next-intl';
import { emphasis } from '@/components/ui/Heading';
import { Icon } from '@/components/ui/Icon';
import type { ListingDetails } from '@/lib/data/schemas';
import { PropertyBlock } from '../PropertyBlock';
import styles from './HouseRules.module.scss';

type HouseRulesProps = {
  stay: NonNullable<ListingDetails['stay']>;
  guests: number;
  /** First name of the advisor who hands over the keys. */
  advisor: string;
};

type Rule = { icon: LucideIcon; text: string; note?: string };

/** A short stay's rules: arrival and departure times, parties, smoking, pets, guests. */
export function HouseRules({ stay, guests, advisor }: HouseRulesProps) {
  const t = useTranslations('property.rules');
  const rules: Rule[] = [
    {
      icon: Clock,
      text: t('checkIn', { time: stay.checkIn }),
      note: t('checkInNote', { advisor }),
    },
    { icon: DoorOpen, text: t('checkOut', { time: stay.checkOut }), note: t('checkOutNote') },
  ];
  if (!stay.parties) {
    rules.push({ icon: PartyPopper, text: t('noParties'), note: t('noPartiesNote') });
  }
  rules.push(
    stay.smoking === 'outside'
      ? { icon: CigaretteOff, text: t('smokingOutside'), note: t('smokingOutsideNote') }
      : { icon: CigaretteOff, text: t('noSmoking') },
  );
  rules.push(
    stay.pets === 'on-request'
      ? { icon: PawPrint, text: t('petsOnRequest'), note: t('petsOnRequestNote') }
      : { icon: PawPrint, text: t(stay.pets === 'yes' ? 'petsYes' : 'petsNo') },
  );
  rules.push({
    icon: Baby,
    text: t('guests', { count: guests }),
    note: t(stay.children ? 'children' : 'noChildren'),
  });

  return (
    <PropertyBlock titleId="rules-title" title={t.rich('title', { em: emphasis })}>
      <ul className={styles.houseRules}>
        {rules.map((rule) => (
          <li key={rule.text} className={styles.houseRulesItem}>
            <Icon icon={rule.icon} className={styles.houseRulesIcon} />
            <p className={styles.houseRulesText}>
              {rule.text}
              {rule.note && <small className={styles.houseRulesNote}>{rule.note}</small>}
            </p>
          </li>
        ))}
      </ul>
    </PropertyBlock>
  );
}
