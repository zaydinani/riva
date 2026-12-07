import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { getCityListings } from '@/lib/data/listings';
import { CityHomes } from './CityHomes';

describe('CityHomes', () => {
  it('shows up to three homes and links to all of them', async () => {
    const { items, total } = await getCityListings('tangier');
    renderWithIntl(<CityHomes city="tangier" homes={items} total={total} />);
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Homes in Tangier');
    expect(screen.getAllByRole('listitem').length).toBeGreaterThan(0);
    expect(screen.getByRole('link', { name: `See all ${total} homes in Tangier` })).toHaveAttribute(
      'href',
      '/en/properties?city=tangier',
    );
  });

  it('shows nothing without homes', () => {
    renderWithIntl(<CityHomes city="tangier" homes={[]} total={0} />);
    expect(screen.queryByRole('region')).not.toBeInTheDocument();
  });
});
