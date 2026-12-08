/**
 * About page: the dates of the timeline. Demo story (`placeholder: true`) agreed with the owner
 * on 2026-12-08: invented but in line with the agency numbers (founded 2017); replace with the
 * agency's own history before going live. The texts live in messages (`aboutPage.timeline`).
 */
export const about = {
  placeholder: true,
  timeline: [
    { year: 2017, key: 'opened' },
    { year: 2019, key: 'marrakech' },
    { year: 2021, key: 'stays' },
    { year: 2023, key: 'casablanca' },
    { year: 2026, key: 'online' },
  ],
} as const;
