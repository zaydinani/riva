import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { getListingPage } from '@/lib/data/listings';
import { ListingLocation } from './ListingLocation';

describe('ListingLocation', () => {
  it('shows the approximate area and the places nearby', async () => {
    const { listing, details } = (await getListingPage('villa-pool-strait-view-tangier'))!;
    renderWithIntl(
      <ListingLocation mode={listing.mode} location={listing.location} nearby={details.nearby} />,
    );
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Location');
    expect(screen.getByText(/once your viewing is booked/)).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(details.nearby.length);
  });

  it('speaks of the booking for a stay', async () => {
    const { listing, details } = (await getListingPage('family-villa-pool-marrakech'))!;
    renderWithIntl(
      <ListingLocation mode={listing.mode} location={listing.location} nearby={details.nearby} />,
    );
    expect(screen.getByText(/once your booking is confirmed/)).toBeInTheDocument();
  });
});
