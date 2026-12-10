import { isCurrentPath, mainNav, pathOf } from '@/config/navigation';
import { whatsappUrl } from '@/lib/contact/whatsapp';

describe('navigation helpers', () => {
  it('marks a page and its sub-pages, never links with a query', () => {
    expect(isCurrentPath('/about', '/about')).toBe(true);
    expect(isCurrentPath('/legal', '/legal/privacy')).toBe(true);
    expect(isCurrentPath('/about', '/about-us')).toBe(false);
    expect(isCurrentPath('/properties?mode=buy', '/properties')).toBe(false);
    expect(
      isCurrentPath('/properties?mode=buy', '/properties', new URLSearchParams('mode=buy')),
    ).toBe(true);
    expect(
      isCurrentPath('/properties?mode=buy', '/properties', new URLSearchParams('mode=rent')),
    ).toBe(false);
  });

  it('strips query and hash', () => {
    expect(pathOf('/properties?mode=buy')).toBe('/properties');
    expect(pathOf('/about#team')).toBe('/about');
  });

  it('keeps the header order of the approved design', () => {
    expect(mainNav.map((link) => link.key)).toEqual(['buy', 'rent', 'stays', 'about', 'contact']);
  });
});

describe('whatsappUrl', () => {
  it('builds a wa.me link with an encoded message', () => {
    expect(whatsappUrl('212600000000')).toBe('https://wa.me/212600000000');
    expect(whatsappUrl('+212 6 00 00 00 00', 'Bonjour & merci')).toBe(
      'https://wa.me/212600000000?text=Bonjour%20%26%20merci',
    );
  });

  it('refuses something that is not a number', () => {
    expect(() => whatsappUrl('call us')).toThrow(RangeError);
  });
});
