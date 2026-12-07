import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { getListingPage } from '@/lib/data/listings';
import { ListingSummary } from './ListingSummary';

async function renderPage(slug: string) {
  const page = (await getListingPage(slug))!;
  renderWithIntl(<ListingSummary {...page} />);
}

describe('ListingSummary', () => {
  it('shows a sale with one H1, its facts and the price per m²', async () => {
    await renderPage('villa-pool-strait-view-tangier');
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getByText(/\/ m² · price in writing/)).toBeInTheDocument();
    expect(screen.queryByText(/Visited and photographed/)).not.toBeInTheDocument();
  });

  it('shows a rental with its deposit', async () => {
    await renderPage('furnished-penthouse-roof-terrace-casablanca');
    expect(screen.getByText(/deposit/)).toBeInTheDocument();
  });

  it('shows a short stay with its guests and who visited it', async () => {
    await renderPage('family-villa-pool-marrakech');
    expect(screen.getByText(/per night, for up to/)).toBeInTheDocument();
    expect(screen.getByText(/replies in about an hour/)).toBeInTheDocument();
  });
});
