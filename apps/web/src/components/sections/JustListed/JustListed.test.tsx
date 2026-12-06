import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { getNewestListing } from '@/lib/data/listings';
import { JustListed } from './JustListed';

vi.mock('next/navigation', async (importOriginal) => ({
  ...(await importOriginal<Record<string, unknown>>()),
  usePathname: () => '/en',
}));

describe('JustListed', () => {
  it('links the whole banner to the newest home', async () => {
    renderWithIntl(<JustListed listing={await getNewestListing()} />);
    const banner = screen.getByRole('link', { name: /Restored riad/ });
    expect(banner).toHaveAttribute('href', '/en/properties/restored-riad-roof-terrace-marrakech');
    expect(banner).toHaveTextContent('New listing');
    expect(banner).toHaveTextContent('3,400,000 MAD');
  });

  it('renders nothing without a listing', () => {
    const { container } = renderWithIntl(<JustListed />);
    expect(container.querySelector('section')).toBeNull();
  });
});
