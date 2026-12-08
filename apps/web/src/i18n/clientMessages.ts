import type { AbstractIntlMessages } from 'next-intl';

/**
 * Translations that client components read. Only these are sent to the browser; the rest
 * (page texts rendered on the server) stay on the server. Add a path here when a client
 * component starts using a new namespace.
 */
export const clientMessagePaths = [
  'common',
  'layout',
  'status',
  'price',
  'modes',
  'propertyTypes',
  'cities',
  'units',
  'listingModes',
  'levels',
  'property.trap',
  'property.gallery',
  'property.viewing',
  'property.brochure',
  'property.calendar',
  'property.booking',
  'kit.filters',
  'properties.error',
  'home.offers',
  'home.chosen',
  'home.newsletter',
  'features',
  'findHome.form',
  'findHome.success',
  'listProperty.how',
  'listProperty.valuation.form',
  'listProperty.success',
  'contactPage.form',
  'contactPage.success',
  'legalPage.dataRequest.form',
  'legalPage.dataRequest.success',
] as const;

/** Copies the listed paths ("home.offers") out of the full messages. */
export function pickClientMessages(
  messages: AbstractIntlMessages,
  paths: readonly string[] = clientMessagePaths,
): AbstractIntlMessages {
  const picked: AbstractIntlMessages = {};
  for (const path of paths) {
    const keys = path.split('.');
    let source: unknown = messages;
    for (const key of keys) source = (source as AbstractIntlMessages | undefined)?.[key];
    if (source === undefined) continue;

    let target = picked;
    keys.slice(0, -1).forEach((key) => {
      target[key] ??= {};
      target = target[key] as AbstractIntlMessages;
    });
    target[keys.at(-1)!] = source as AbstractIntlMessages;
  }
  return picked;
}
