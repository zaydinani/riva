/** What an owner wants to do with the home; drives the How it works switch and the valuation form. */
export const ownerIntentValues = ['sell', 'rent', 'stay'] as const;
export type OwnerIntent = (typeof ownerIntentValues)[number];
