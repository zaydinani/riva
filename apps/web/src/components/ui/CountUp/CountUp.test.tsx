import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CountUp, formatCount, parseCount } from './CountUp';

describe('CountUp', () => {
  it('finds the first number and keeps its grouping', () => {
    const parsed = parseCount('1,250 homes');
    expect(parsed).toEqual({ prefix: '', value: 1250, separator: ',', suffix: ' homes' });
    expect(formatCount(parsed!, 980)).toBe('980 homes');
    expect(formatCount(parsed!, 12345)).toBe('12,345 homes');
    expect(parseCount('92 %')?.value).toBe(92);
    expect(parseCount('no number')).toBeNull();
  });

  it('renders the real value for everyone before anything moves', () => {
    render(<CountUp>96</CountUp>);
    expect(screen.getAllByText('96')).toHaveLength(2);
  });
});
