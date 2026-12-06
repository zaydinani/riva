import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { getAgencyNumbers, getFeaturedListings } from '@/lib/data/listings';
import { HomeHero } from './HomeHero';

vi.mock('next/navigation', async (importOriginal) => ({
  ...(await importOriginal<Record<string, unknown>>()),
  usePathname: () => '/en',
}));

describe('HomeHero', () => {
  it('has the one H1, the numbers, the featured home and the search form', async () => {
    const [numbers, [featured]] = await Promise.all([getAgencyNumbers(), getFeaturedListings(1)]);
    renderWithIntl(<HomeHero numbers={numbers} featured={featured} />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Homes across Morocco');
    expect(screen.getByText('Homes listed today')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Villa with pool/ })).toHaveAttribute(
      'href',
      '/en/properties/villa-pool-strait-view-tangier',
    );
    const search = screen.getByRole('search', { name: 'Search homes' });
    expect(search).toHaveAttribute('action', '/en/properties');
    expect(search).toHaveAttribute('method', 'get');
  });
});
