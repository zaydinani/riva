/**
 * City pages: the numbers, what each city is good for and the travel times. Template values
 * (`placeholder: true`) agreed with the owner on 2026-12-07: replace the numbers with the
 * agency's own figures before going live. Travel times are rounded door-to-door estimates.
 * Texts live in the messages (`cityPage.cities.<slug>`); this file holds only what is counted.
 */
export const cities = {
  tangier: {
    placeholder: true,
    numbers: { homesListed: 42, pricePerSquareMetre: 14500, averageRent: 9000, staysFrom: 650 },
    goodFor: ['sea', 'commute', 'value'],
    travel: { train: 130, airport: 20, coast: 5 },
  },
  marrakech: {
    placeholder: true,
    numbers: { homesListed: 56, pricePerSquareMetre: 16000, averageRent: 11000, staysFrom: 800 },
    goodFor: ['sun', 'history', 'stays'],
    travel: { train: 160, airport: 15, coast: 180 },
  },
  casablanca: {
    placeholder: true,
    numbers: { homesListed: 71, pricePerSquareMetre: 17500, averageRent: 12500, staysFrom: 700 },
    goodFor: ['work', 'schools', 'sea'],
    travel: { train: 130, airport: 45, coast: 15 },
  },
} as const;
