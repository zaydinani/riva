import { localeDirection, routing } from '@/i18n/routing';

describe('routing', () => {
  it('serves English and French (Arabic switched off), English by default, always with a prefix', () => {
    expect(routing.locales).toEqual(['en', 'fr']);
    expect(routing.defaultLocale).toBe('en');
    expect(routing.localePrefix).toBe('always');
  });

  it('writes Arabic right to left and the others left to right', () => {
    expect(localeDirection('ar')).toBe('rtl');
    expect(localeDirection('en')).toBe('ltr');
    expect(localeDirection('fr')).toBe('ltr');
  });
});
