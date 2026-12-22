import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { getListingPage } from '@/lib/data/listings';
import { ListingFloorPlans } from './ListingFloorPlans';

describe('ListingFloorPlans', () => {
  it('draws one plan per level, under an anchor', async () => {
    const page = (await getListingPage('villa-pool-strait-view-tangier'))!;
    const { container } = renderWithIntl(<ListingFloorPlans listing={page.listing} />);
    expect(container.querySelector('#plans')).not.toBeNull();
    expect(screen.getAllByRole('img', { name: /^Floor plan: / })).toHaveLength(
      page.listing.floorPlans.length,
    );
  });

  it('draws nothing for a home without plans', async () => {
    const page = (await getListingPage('villa-pool-strait-view-tangier'))!;
    const { container } = renderWithIntl(
      <ListingFloorPlans listing={{ ...page.listing, floorPlans: [] }} />,
    );
    expect(container.querySelector('#plans')).toBeNull();
  });
});
