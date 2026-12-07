import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { getListingPage, getSimilarListings } from '@/lib/data/listings';
import { SimilarHomes } from './SimilarHomes';

vi.mock('next/navigation', async (importOriginal) => ({
  ...(await importOriginal<Record<string, unknown>>()),
  usePathname: () => '/en',
}));

describe('SimilarHomes', () => {
  it('shows other stays and links to all of them', async () => {
    const page = (await getListingPage('family-villa-pool-marrakech'))!;
    const listings = await getSimilarListings(page.listing);
    renderWithIntl(<SimilarHomes mode="stay" listings={listings} />);
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Other places to stay');
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(listings.length);
    expect(screen.getByRole('link', { name: /All short stays/ })).toBeInTheDocument();
  });

  it('renders nothing when there are no other homes', () => {
    const { container } = renderWithIntl(<SimilarHomes mode="buy" listings={[]} />);
    expect(container.querySelector('section')).toBeNull();
  });
});
