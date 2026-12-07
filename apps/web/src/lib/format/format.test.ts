import { formatArea, formatDate, formatMoney, formatNumber, formatPercent, formatTime } from '.';

// Intl output uses no-break spaces; compare with plain spaces.
const plain = (text: string) => text.replace(/[  ]/g, ' ');

describe('formatMoney', () => {
  it('writes whole dirhams, amount first', () => {
    expect(plain(formatMoney(1650000, 'en'))).toBe('1,650,000 MAD');
    expect(plain(formatMoney(1650000, 'fr'))).toBe('1 650 000 MAD');
  });

  it('uses Western digits and the Arabic currency abbreviation on /ar', () => {
    const text = plain(formatMoney(850, 'ar'));
    expect(text).toMatch(/^850 /);
    expect(text).not.toContain('MAD');
  });

  it('refuses cents and negative amounts', () => {
    expect(() => formatMoney(12.5, 'en')).toThrow(RangeError);
    expect(() => formatMoney(-1, 'en')).toThrow(RangeError);
  });
});

describe('formatNumber and formatArea', () => {
  it('groups digits per language', () => {
    expect(plain(formatNumber(12000, 'en'))).toBe('12,000');
    expect(plain(formatNumber(12000, 'fr'))).toBe('12 000');
    expect(formatNumber(12000, 'ar')).toMatch(/^12.000$/);
  });

  it('adds m² after the area', () => {
    expect(plain(formatArea(128, 'en'))).toBe('128 m²');
  });

  it('writes percentages with at most one decimal, in Western digits', () => {
    expect(formatPercent(2.5, 'en')).toBe('2.5%');
    expect(plain(formatPercent(2.5, 'fr'))).toBe('2,5 %');
    expect(formatPercent(20, 'ar')).toMatch(/^20\D*%\D*$/);
  });
});

describe('formatDate and formatTime', () => {
  // 23:30 UTC on 31 Dec is already 1 January in Casablanca (UTC+1).
  const newYearInCasablanca = '2026-12-31T23:30:00Z';

  it('shows dates in the Casablanca time zone', () => {
    expect(formatDate(newYearInCasablanca, 'en')).toBe('1 January 2027');
    expect(formatDate(newYearInCasablanca, 'fr')).toBe('1 janvier 2027');
    expect(formatTime(newYearInCasablanca, 'en')).toBe('00:30');
  });

  it('has short and month styles', () => {
    expect(formatDate('2026-12-06T10:00:00Z', 'en', 'month')).toBe('December 2026');
    expect(formatDate('2026-12-06T10:00:00Z', 'en', 'short')).toBe('Sun 6 Dec');
  });
});
