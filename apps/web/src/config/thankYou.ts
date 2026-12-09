/** Forms the thank-you page can speak for (`/thank-you?form=…`); anything else reads `general`. */
export const thankYouFormValues = ['viewing', 'stay', 'request', 'owner', 'contact'] as const;

export type ThankYouForm = (typeof thankYouFormValues)[number] | 'general';

export function thankYouForm(value: string | string[] | undefined): ThankYouForm {
  return typeof value === 'string' && (thankYouFormValues as readonly string[]).includes(value)
    ? (value as ThankYouForm)
    : 'general';
}
