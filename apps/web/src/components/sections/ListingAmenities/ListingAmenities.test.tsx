import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { getListingPage } from '@/lib/data/listings';
import { ListingAmenities } from './ListingAmenities';

describe('ListingAmenities', () => {
  it('groups a sale’s features under headings', async () => {
    const page = (await getListingPage('villa-pool-strait-view-tangier'))!;
    renderWithIntl(<ListingAmenities amenities={page.details.amenities} layout="grouped" />);
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Features');
    expect(screen.getByText('Inside')).toBeInTheDocument();
    expect(screen.getAllByRole('list').length).toBeGreaterThan(1);
  });

  it('lists a stay’s amenities in one list', async () => {
    const page = (await getListingPage('family-villa-pool-marrakech'))!;
    renderWithIntl(<ListingAmenities amenities={page.details.amenities} layout="flat" />);
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('What’s included');
    expect(screen.getAllByRole('list')).toHaveLength(1);
    expect(screen.getAllByRole('listitem')).toHaveLength(page.details.amenities.length);
  });
});
