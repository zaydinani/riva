import { useTranslations } from 'next-intl';
import { Tag, type TagTone } from '../Tag';

export type ListingStatus = 'available' | 'under-offer' | 'sold' | 'rented' | 'booked';

const statusTone: Record<ListingStatus, TagTone> = {
  available: 'accent',
  'under-offer': 'offer',
  sold: 'closed',
  rented: 'closed',
  booked: 'closed',
};

const statusKey = {
  available: 'available',
  'under-offer': 'underOffer',
  sold: 'sold',
  rented: 'rented',
  booked: 'booked',
} as const satisfies Record<ListingStatus, string>;

type StatusTagProps = {
  status: ListingStatus;
  /** Filled version, for use over photos. */
  solid?: boolean;
  className?: string;
};

/** The listing's true status, always as a word (never colour alone). */
export function StatusTag({ status, solid, className }: StatusTagProps) {
  const t = useTranslations('status');
  return (
    <Tag tone={statusTone[status]} solid={solid} className={className}>
      {t(statusKey[status])}
    </Tag>
  );
}
