/**
 * "List your property": the numbers in the hero and the agency's fee for each offer. Template
 * values (`placeholder: true`) agreed with the owner on 2026-12-07: replace them with the real
 * terms before going live.
 */
export const ownerTerms = {
  placeholder: true,
  numbers: {
    homesSoldOrLet: 128,
    daysToSell: 74,
    ownersWhoReturn: 87,
    valuationHours: 48,
  },
  fees: {
    /** Percentage of the sale price, paid at the notary's signing. */
    sell: { percent: 2.5 },
    /** Months of rent, paid once when the lease is signed. */
    rent: { months: 1 },
    /** Percentage of what the nights earn. */
    stay: { percent: 20 },
  },
} as const;
