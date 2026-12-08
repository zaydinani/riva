/**
 * The FAQ page's groups and their questions, in order. Texts live in messages under
 * `faq.<group>.items.<key>`; the Owners group is shared with List your property.
 */
export const faqGroups = {
  buying: ['visitFee', 'fees', 'foreigners', 'documents', 'timing'],
  renting: ['deposit', 'lease', 'documents', 'fee'],
  stays: ['confirm', 'cleaning', 'checkin', 'cancel', 'minimum'],
  owners: ['exclusive', 'fee', 'documents', 'abroad', 'ownUse', 'photos'],
} as const;

export type FaqGroup = keyof typeof faqGroups;

export const faqGroupValues = Object.keys(faqGroups) as FaqGroup[];
