import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CountUp, formatCount, parseCount } from './CountUp';

function stubBrowser(top: number) {
  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => ({ matches: false })),
  );
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      observe = vi.fn();
      disconnect = vi.fn();
    },
  );
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({ top } as DOMRect);
}

describe('CountUp', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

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

  it('keeps the value of a number already on screen when the page opens', () => {
    stubBrowser(100);
    const { container } = render(<CountUp>96</CountUp>);
    expect(container.querySelector('[aria-hidden="true"]')).toHaveTextContent('96');
  });

  it('sets a number further down back to its start, ready to count when it scrolls in', () => {
    stubBrowser(window.innerHeight + 400);
    const { container } = render(<CountUp from={10}>96</CountUp>);
    expect(container.querySelector('[aria-hidden="true"]')).toHaveTextContent('10');
  });
});
