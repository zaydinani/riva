import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { CityNumbers } from './CityNumbers';

const numbers = { homesListed: 42, pricePerSquareMetre: 14500, averageRent: 9000, staysFrom: 650 };

describe('CityNumbers', () => {
  it('lists the four numbers with their labels', () => {
    renderWithIntl(<CityNumbers city="tangier" numbers={numbers} />);
    const list = screen.getByLabelText('Tangier in numbers');
    expect(list.querySelectorAll('dt')).toHaveLength(4);
    expect(screen.getByText('Homes we have listed').nextSibling).toHaveTextContent('42');
    expect(screen.getByText('Average price per m² to buy').nextSibling).toHaveTextContent(
      /^14,500\s?MAD$/,
    );
    expect(screen.getAllByText('MAD', { selector: 'span' })).toHaveLength(3);
    expect(screen.getByText('Short stays from, per night').nextSibling).toHaveTextContent(
      '650 MAD',
    );
  });
});
