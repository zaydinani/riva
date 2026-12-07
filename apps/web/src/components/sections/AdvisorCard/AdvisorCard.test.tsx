import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { getListingPage } from '@/lib/data/listings';
import { AdvisorCard } from './AdvisorCard';

describe('AdvisorCard', () => {
  it('names the advisor and the languages they speak', async () => {
    const { advisor } = (await getListingPage('family-villa-pool-marrakech'))!;
    renderWithIntl(<AdvisorCard advisor={advisor} />);
    expect(screen.getByText('Your advisor for this home')).toBeInTheDocument();
    expect(screen.getByText(/^Speaks /)).toBeInTheDocument();
  });

  it('has a one-line variant', async () => {
    const { advisor } = (await getListingPage('family-villa-pool-marrakech'))!;
    renderWithIntl(<AdvisorCard advisor={advisor} variant="compact" />);
    expect(screen.queryByText('Your advisor for this home')).not.toBeInTheDocument();
  });
});
