/**
 * Contact page: train times between the three cities, in minutes. Template values
 * (`placeholder: true`): check them against the ONCF timetable before going live.
 */
export const contact = {
  placeholder: true,
  trains: [
    { from: 'tangier', to: 'casablanca', minutes: 130 },
    { from: 'casablanca', to: 'marrakech', minutes: 160 },
    { from: 'tangier', to: 'marrakech', minutes: 300 },
  ],
} as const;
