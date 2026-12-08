import { cityValues } from '@/lib/data/vocabulary';

/**
 * Links of the header, mobile menu and footer. Labels are message keys under `layout`, so the
 * same list serves every language. Slugs stay in English in all three languages.
 */

export type NavLink = {
  /** Message key under `layout.nav` (header) or `layout.footer` (footer columns). */
  key: string;
  href: string;
};

/** Header and mobile menu, in this order. */
export const mainNav = [
  { key: 'buy', href: '/properties?mode=buy' },
  { key: 'rent', href: '/properties?mode=rent' },
  { key: 'stays', href: '/properties?mode=stay' },
  { key: 'about', href: '/about' },
  { key: 'contact', href: '/contact' },
] as const satisfies readonly NavLink[];

/** "List your property" (header, menu) and "Talk to an advisor" (header button, menu). */
export const listPropertyHref = '/list-your-property';
export const advisorHref = '/contact';

export const footerExplore = [
  { key: 'buy', href: '/properties?mode=buy' },
  { key: 'rent', href: '/properties?mode=rent' },
  { key: 'stays', href: '/properties?mode=stay' },
  { key: 'newListings', href: '/properties?sort=newest' },
] as const satisfies readonly NavLink[];

/** City pages, listed under Explore after the offers (labels come from `cities`). */
export const footerCities = cityValues.map((city) => ({ city, href: `/cities/${city}` }));

export const footerAgency = [
  { key: 'aboutRiva', href: '/about' },
  { key: 'team', href: '/about#team' },
  { key: 'howWeWork', href: '/about#how-we-work' },
  { key: 'questions', href: '/faq' },
] as const satisfies readonly NavLink[];

export const legalNav = [
  { key: 'privacy', href: '/legal/privacy' },
  { key: 'terms', href: '/legal/terms' },
  { key: 'stayTerms', href: '/legal/stay-terms' },
  { key: 'cookies', href: '/legal/cookies' },
  { key: 'accessibility', href: '/legal/accessibility' },
  { key: 'notice', href: '/legal/notice' },
] as const satisfies readonly NavLink[];

/** `/about#team` → `/about`; `/properties?mode=buy` → `/properties`. */
export function pathOf(href: string): string {
  return href.split(/[?#]/)[0] ?? href;
}

/**
 * Whether a header link is the current page. Links that carry a query (Buy, Rent, Short stays)
 * are never marked here: reading the query would make every page render on the client. The
 * listings page marks its own mode.
 */
export function isCurrentPath(href: string, pathname: string): boolean {
  if (/[?#]/.test(href)) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}
