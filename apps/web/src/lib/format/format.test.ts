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
  // Morocco's offset comes from the time zone data, which has changed between releases (UTC+1
  // most of the year in older data, UTC+0 in tz 2026 data). The expected day and time are read
  // from that same data, so the test checks the zone is applied, whatever offset it holds.
  const newYearsEve = '2026-12-31T23:30:00Z';
  const inZone = (timeZone: string, options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat('en-GB', { timeZone, ...options }).format(new Date(newYearsEve));

  it('shows dates in the Casablanca time zone', () => {
    const day = inZone('Africa/Casablanca', { day: 'numeric', month: 'long', year: 'numeric' });
    expect(formatDate(newYearsEve, 'en')).toBe(day);
    expect(['31 December 2026', '1 January 2027']).toContain(day);
    expect(formatDate(newYearsEve, 'fr')).toBe(
      day === '1 January 2027' ? '1 janvier 2027' : '31 décembre 2026',
    );
    expect(formatTime(newYearsEve, 'en')).toBe(
      inZone('Africa/Casablanca', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }),
    );
    // Tokyo is already on 1 January at 08:30: a date shown there would not match.
    expect(formatTime(newYearsEve, 'en')).not.toBe('08:30');
  });

  it('has short and month styles', () => {
    expect(formatDate('2026-12-06T10:00:00Z', 'en', 'month')).toBe('December 2026');
    expect(formatDate('2026-12-06T10:00:00Z', 'en', 'short')).toBe('Sun 6 Dec');
  });
});
